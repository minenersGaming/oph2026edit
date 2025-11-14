import type { auth } from "../server/auth";
import { createAuthClient } from "better-auth/client";
import { inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
	plugins: [inferAdditionalFields<typeof auth>()],
});

const signIn = async () => {
	const data = await authClient.signIn.social({
		provider: "google",
		idToken: {
			token: "",
			accessToken: ""
		}
	});
};

