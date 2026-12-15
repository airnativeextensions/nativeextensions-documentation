---
title: "404 Error When Accessing a Repository"
---

GitHub returns a `404` page whenever you browse to a private repository that your current GitHub session does not have permission to view.

If you have purchased an extension (or hold an active licence) and see a `404` error when opening its repository, work through these steps:

<figure className="ane-figure">

![Three-step process to resolve a GitHub 404 error: sign in with the linked GitHub username, accept the distriqt organisation invitation, and access private repositories](../images/github-access-flow.svg)

<figcaption>Resolving GitHub 404 Errors for Private Repositories</figcaption>
</figure>

1. **Sign in with the correct GitHub account**: Confirm you are signed in to GitHub using the exact username registered on your [airnativeextensions.com](https://airnativeextensions.com) account. If you are signed out, or signed into a different personal/work account, GitHub displays a `404` page rather than a login prompt.
2. **Accept your GitHub organisation invitation**: Before GitHub grants access to private repositories, you must accept your invitation to the `distriqt` organisation. Either check the email address linked to your GitHub account for the invitation, or browse directly to [github.com/distriqt](https://github.com/distriqt) while signed in and click **Join**.
3. **Check whether the invitation expired or your licence lapsed**: GitHub organisation invitations expire after 7 days. If you no longer see a pending invite at [github.com/distriqt](https://github.com/distriqt), verify your GitHub username and subscription status in your [airnativeextensions.com](https://airnativeextensions.com) account or contact support to resend the invite.

:::tip[Using `apm` to install extensions]
Once your licence is active, you do not need to manually download ANEs from GitHub. The [AIR Package Manager (`apm`)](https://apm.airsdk.dev) can download and update your licensed extensions and dependencies directly from the command line.
:::

### AIR Package Manager (apm)

You should use the [AIR Package Manager](https://apm.airsdk.dev) to install extensions, which will ensure that you always have the correct version of the extension installed and easily allow you to manage updates. 

If you are having access issues using `apm` check that you have correctly added your classic Personal Access Token. 

You can add a token to `apm` by following the guide here [apm Authentication](https://apm.airsdk.dev/docs/usage#authentication)
