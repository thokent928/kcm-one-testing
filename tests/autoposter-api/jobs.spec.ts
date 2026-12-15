import { expect, test, type Clients } from "../../fixtures/api";

// Expected results for the admin user. Phase 2 adds one per user.
const expected = {
  detail: 200,
  list: 200,
  runs: 200,
};

async function firstJobId(authedApi: Clients): Promise<number> {
  const { jobs } = await (
    await authedApi.autoposter.get("industries/1/jobs?limit=1")
  ).json();
  return jobs[0].id;
}

test.describe("jobs", () => {
  test("lists jobs", async ({ authedApi }) => {
    const response = await authedApi.autoposter.get(
      "industries/1/jobs?limit=1"
    );
    expect(response.status()).toBe(expected.list);

    const { jobs } = await response.json();
    expect(jobs).toHaveLength(1);
  });

  test("gets a job by id", async ({ authedApi }) => {
    const id = await firstJobId(authedApi);

    const response = await authedApi.autoposter.get(`industries/1/jobs/${id}`);
    expect(response.status()).toBe(expected.detail);

    const { job } = await response.json();
    expect(job.id).toBe(id);
  });

  test("lists a job's runs", async ({ authedApi }) => {
    const id = await firstJobId(authedApi);

    const response = await authedApi.autoposter.get(
      `industries/1/jobs/${id}/runs?limit=1`
    );
    expect(response.status()).toBe(expected.runs);

    const { runs } = await response.json();
    expect(Array.isArray(runs)).toBe(true);
  });
});
