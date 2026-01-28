---
name: unsplash
description: Search for high-quality photos on Unsplash using the official Unsplash API. Use when the user needs to find images, get image URLs, or search for visual content. Requires UNSPLASH_ACCESS_KEY environment variable.
---

# Unsplash Skill for Clawdbot

This is a specialized skill for [Clawdbot](https://github.com/clawdbot/clawdbot) to search and retrieve high-quality photos from Unsplash.

## Setup

This skill requires an Unsplash Access Key.
1. Register as a developer at https://unsplash.com/developers
2. Create a new application to get your `Access Key`.
3. Set the environment variable: `export UNSPLASH_ACCESS_KEY='your_access_key'`

## Usage

### Search Photos

To search for photos, run the `search.js` script:

```bash
node /root/clawd/skills/unsplash/scripts/search.js "query" [perPage]
```

**Example:**
Search for 3 photos of "mountains":
```bash
node /root/clawd/skills/unsplash/scripts/search.js "mountains" 3
```

## Attribution

When using images from Unsplash, remember to attribute the photographers as per Unsplash API Guidelines. The `user.name` and `user.links.html` fields in the response can be used for this.
