import { PGlite } from "@electric-sql/pglite";
import fs from "node:fs";
import assert from "node:assert/strict";
const db = new PGlite();
try {
  for (const path of [
    "scripts/fixtures/roles.sql",
    "supabase/catalog.sql",
    "supabase/seed.sql",
    "supabase/enquiries.sql",
    "supabase/bookings.sql",
    "supabase/bookings.sql",
    "scripts/fixtures/visibility.sql",
  ]) {
    await db.exec(fs.readFileSync(path, "utf8"));
    console.log("OK", path);
  }
  await db.exec(
    "set role anon;select record_wear_enquiry('Suit','Ketan');select record_wear_enquiry('Suit','Ketan');select record_wear_enquiry('bogus','Ketan')",
  );
  const booking =
    "select request_booking('Test','9999999999','Suit',current_date+7,null,null) as result";
  for (const expected of ["saved", "wait"])
    assert.equal((await db.query(booking)).rows[0].result, expected);
  await db.exec(
    "reset role;update bookings set created_at=now()-interval '4 minutes';insert into bookings(customer,mobile,garment,required_date,created_at) select 'Test','9999999999','Suit',current_date+7,now()-interval '5 minutes' from generate_series(1,4);set role anon",
  );
  assert.equal((await db.query(booking)).rows[0].result, "wait");
  for (const table of ["bookings", "design_enquiries"])
    await assert.rejects(db.query("select * from " + table), { code: "42501" });
  await db.exec("set role authenticated");
  for (const table of ["bookings", "design_enquiries"])
    assert.equal((await db.query("select * from " + table)).rows.length, 0);
  await db.exec("set test.uid='00000000-0000-0000-0000-000000000001'");
  assert.equal(
    (
      await db.query(
        "update design_enquiries set status='Reviewed' returning garment",
      )
    ).rows.length,
    1,
  );
  assert.equal(
    (await db.query("update bookings set status='Confirmed' returning id")).rows
      .length,
    5,
  );
  console.log("PASS privacy, owner updates and spam thresholds");
} catch (e) {
  console.log(e.message);
  process.exitCode = 1;
} finally {
  await db.close();
}
