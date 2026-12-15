---
title: "Keeping Updated"
slug: /faqs/updates/
---

Keeping your development environment up to date is essential for accessing the latest features, platform compliance updates, and fixes. Below are the best ways to stay informed about new releases and check your projects for updates.


## News & Community Channels

We regularly publish monthly extension roundups and announcements on our [news page](/news/), along with tips and notes on new AIR SDK features. This is the best place to stay informed about new releases, platform policy changes, and important updates from the team.

<figure className="ane-figure">

![AIR Native Extensions news page showing recent announcements and monthly release roundups](../images/news.png)

<figcaption>AIR Native Extensions News Page</figcaption>
</figure>

To receive automatic notifications in your preferred feed reader, subscribe to our RSS feed:

```text
https://docs.airnativeextensions.com/news/rss.xml
```

We also share release announcements on the [AIR SDK Discord server](https://discord.gg/6KMBbXcB) and in [GitHub Discussions](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3459).


## GitHub Releases

We use GitHub Releases across all of our extensions as the primary channel for distributing updates. Each release includes a changelog highlighting new features, bug fixes, and version-specific dependency or compatibility notes.

To get email notifications whenever a specific extension is updated, open its repository on GitHub, click **Watch**, select **Custom**, and tick **Releases**:

<figure className="ane-figure">

![GitHub repository Watch menu configured to notify on Releases only](../images/github-watch-releases.png)

<figcaption>Subscribing to GitHub Release Notifications</figcaption>
</figure>

Alternatively, select **All Activity** if you also want notifications for discussions and issues:

<figure className="ane-figure">

![GitHub repository Watch menu configured for All Activity notifications](../images/github-watch-all.png)

<figcaption>Subscribing to All Repository Activity</figcaption>
</figure>


## Checking Your Project for Updates

### AIR Package Manager (`apm`)

The quickest way to check and update installed packages is with the [AIR Package Manager (`apm`)](https://apm.airsdk.dev) CLI. Run `apm outdated` in your project directory to list every installed package with a newer version available:

```bash
apm outdated
```

To update your project's packages to their latest compatible versions, run:

```bash
apm update
```

### Git

You can also use standard Git tools to manually clone, fetch, and track repository status if you prefer direct control over updates.

:::note[Why we recommend `apm` over manual Git clones]
Because applications often rely on multiple extensions and shared dependencies, maintaining separate Git clones quickly becomes cumbersome and makes keeping versions in sync harder. Using `apm` alongside GitHub Release notifications provides a far more reliable workflow for most projects.
:::


## Email Updates

We are planning to restart email update digests in the future. Stay tuned to our [news page](/news/) for announcements.
