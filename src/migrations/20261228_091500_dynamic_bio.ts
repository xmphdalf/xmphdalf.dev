import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";

const FIXED = "4+ years at Techholding";

/** Swaps the fixed tenure in the bio for placeholders. An edited bio is left as it is. */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const { bio } = await payload.findGlobal({ slug: "profile", depth: 0, overrideAccess: true, req });
  if (!bio?.includes(FIXED)) {
    payload.logger.info("Bio has no fixed tenure, nothing to update.");
    return;
  }

  await payload.updateGlobal({
    slug: "profile",
    data: { bio: bio.replace(FIXED, "{years} at {company}") },
    overrideAccess: true,
    context: { skipRevalidate: true },
    req,
  });
  payload.logger.info("Bio now uses {years} and {company}.");
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // The bio may have been edited since, so nothing is changed on rollback.
  payload.logger.info("Dynamic bio rollback is a no-op.");
}
