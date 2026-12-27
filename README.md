# Shiftline cab enquiries

Install with npm ci on Node 22.13+ and run npm run dev. For release run npm run lint, npx tsc --noEmit, npm run build and npm start. Test the full-page journey by scrolling through both stops in both directions.

## Business configuration

Set these in .env.local before building, then restart or rebuild.

- NEXT_PUBLIC_BUSINESS_NAME — verified trading name. Shiftline is a working title.
- NEXT_PUBLIC_WHATSAPP — WhatsApp number with country code, digits only. If unset, WhatsApp asks for a recipient.
- NEXT_PUBLIC_SITE_URL — canonical origin including https, without trailing slash. Defaults to http://localhost:3000 for local metadata, sitemap and robots.
- BUSINESS_ADDRESS — verified public street address. LocalBusiness JSON-LD is omitted unless all four values are supplied.

The form opens a prefilled message. Customers review and send in WhatsApp. No data is saved here and no ride is automatically confirmed. Replace the illustrative generated hero in public/cab.webp and add verified vehicle details before advertising a specific fleet.

## Scroll-controlled video

No commercial footage ships with the site. The homepage uses the existing scroll-driven Three.js route when no video is configured or the video fails to load. With a configured film, one paused HTML video follows the same timeline. Reduced motion keeps a static poster.

1. Supply one continuous edit showing the approach, passenger walking and boarding, door closing, city turns, IT campus exit, mountain drive and parking. Use the same cut and timing for the mobile rendition.
2. Set NEXT_PUBLIC_CINEMA_VIDEO in .env.local to the actual public path or HTTPS URL of the desktop MP4 or WebM. Set NEXT_PUBLIC_CINEMA_VIDEO_MOBILE for an optional mobile rendition. With only one source, both sizes use it. Restart dev or rebuild for deployment.
3. In app/cinemaManifest.ts set each cue to the shot time in seconds divided by the total duration. The eight entries correspond to Hero, About, Services, Corporate, Weekend, Fleet, Booking and Footer. Default fractions are provisional. Keep them increasing from 0 to 1.
4. Serve the correct MIME type and byte-range responses. Test seeking forward and backward on Chrome, Safari and phones with a cold cache. Confirm that the video remains paused after scrolling and the booking form works with the media request blocked.

### Encoding the supplied master

For broad browser support use H.264 MP4, 24 fps, yuv420p and a closed GOP of six frames. Use fast-start metadata. Run this PowerShell command with the input and output environment variables set to real local paths. Set VIDEO_HEIGHT to 1080 for desktop and 720 for mobile. Use a portrait-safe crop for the mobile master.

```powershell
ffmpeg -i $env:VIDEO_MASTER -an -vf "fps=24,scale=-2:$env:VIDEO_HEIGHT" -c:v libx264 -pix_fmt yuv420p -crf 20 -g 6 -keyint_min 6 -sc_threshold 0 -movflags +faststart $env:VIDEO_OUTPUT
```

### Three.js driving fallback
All six assets in app/assets.ts are temporary procedural stand-ins. Put optimized GLB or GLTF and its sidecars under public/models and assign each registry entry a root-relative path. Empty entries retain the demo. Drei useGLTF supports Draco and Meshopt. Supply decoder access for compressed files. Use web-friendly textures and test GPU memory on target hardware.

Use metres, Y up, road along +X, passenger side +Z, ground y=0. Vehicle origin at ground centre, length 4.5 m. Name wheel pivot groups WheelFL, WheelFR, WheelRL, WheelRR with local Z axles and radius 0.41 m. RearDoor turns about local Y at its front hinge. Passenger faces +Z at rest, feet at origin. Supply in-place Walking, Entering, Seated and Exiting clips with matching endpoints. The controller supplies horizontal travel. Adjust seat offsets and timing for the final rig.

## Driving route

Edit the X, Y, Z waypoints in app/routePath.ts. Pickup and office stops use waypoint indices 4 and 14. Update these if inserting points. Keep each stop level and straight and leave space on local +Z for the passenger. The final waypoint is the parking position. Set NEXT_PUBLIC_DEBUG_ROUTE=1 in .env.local and restart npm run dev for a cyan centreline and magenta waypoint markers. This overlay is excluded from production.

app/motion.ts maps fractional chapters to metres and camera shots. app/Road.tsx builds the surface and markings from the same frames as the vehicle. The vehicle uses local +X forward. Keep wheel pivots outside the optional Body group, which receives suspension and roll. Front wheel pivots have positive local X. The cab and passenger are procedural approximations.

The default buildings and trees are placed relative to the curve and checked against the road. Replacement environment files use world coordinates. Validate their clearances against the debug line and camera views, including on slopes. The procedural ground extends laterally from the road and is intended for broad bends, not hairpins or overlapping roads.
