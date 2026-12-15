import { writeFileSync } from "node:fs";

import { sessionFile, test, type Session } from "../../fixtures/api";

test("log in through auth-api", async ({ api }) => {
  const { TEST_USER_EMAIL, TEST_USER_PASSWORD } = process.env;
  if (!TEST_USER_EMAIL || !TEST_USER_PASSWORD) {
    throw new Error("Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env");
  }

  const response = await api.auth.post("authenticate", {
    data: { password: TEST_USER_PASSWORD, username: TEST_USER_EMAIL },
  });
  if (!response.ok()) {
    throw new Error(`Test user login failed: ${response.status()}`);
  }

  const { token, user } = await response.json();
  const session: Session = { token, userId: user.id };
  writeFileSync(sessionFile, JSON.stringify(session));
});
