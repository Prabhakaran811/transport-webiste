# Shiftline cab enquiries

Install with npm ci on Node 22.13+ and run npm run dev. For release run npm run lint, npx tsc --noEmit, npm run build and npm start. Test the full-page journey by scrolling through both stops in both directions.

## Business configuration

Set these in .env.local before building, then restart or rebuild.

- NEXT_PUBLIC_BUSINESS_NAME — verified trading name. Shiftline is a working title.
- NEXT_PUBLIC_WHATSAPP — WhatsApp number with country code, digits only. If unset, WhatsApp asks for a recipient.
- NEXT_PUBLIC_SITE_URL — canonical origin including https, without trailing slash. Defaults to http://localhost:3000 for local metadata, sitemap and robots.
- BUSINESS_ADDRESS — verified public street address. LocalBusiness JSON-LD is omitted unless all four values are supplied.

The form opens a prefilled message. Customers review and send in WhatsApp. No data is saved here and no ride is automatically confirmed. Replace the illustrative generated hero in public/cab.webp and add verified vehicle details before advertising a specific fleet.

## Journey assets

app/Journey.tsx measures the eight data-chapter elements and maps full-document progress (0–1) to fractional chapters (0–7). The final stop is the bottom of the footer. Keep the chapter order in sync with app/motion.ts, which derives absolute poses for both scroll directions. app/Scene.tsx renders one fixed, demand-driven WebGL2 canvas behind the HTML. No pinning or scroll interception is required. Below 800px, reduced motion and unsupported browsers use a static journey.

All six assets in app/assets.ts are temporary procedural stand-ins. Put optimized GLB or GLTF and its sidecars under public/models and assign each registry entry a root-relative path. Empty entries retain the demo. Drei useGLTF supports Draco and Meshopt. Supply decoder access for compressed files. Use web-friendly textures and test GPU memory on target hardware.

Use metres, Y up, road along +X, passenger side +Z, ground y=0. Vehicle origin at ground centre, length 4.5 m. Name wheel pivot groups WheelFL, WheelFR, WheelRL, WheelRR with local Z axles and radius 0.41 m. RearDoor turns about local Y at its front hinge. Passenger faces +Z at rest, feet at origin. Supply in-place Walking, Entering, Seated and Exiting clips with matching endpoints. The controller supplies horizontal travel. Adjust seat offsets and timing for the final rig.

## Driving route

Edit the X, Y, Z waypoints in app/routePath.ts. Pickup and office stops use waypoint indices 4 and 14. Update these if inserting points. Keep each stop level and straight and leave space on local +Z for the passenger. The final waypoint is the parking position. Set NEXT_PUBLIC_DEBUG_ROUTE=1 in .env.local and restart npm run dev for a cyan centreline and magenta waypoint markers. This overlay is excluded from production.

app/motion.ts maps fractional chapters to metres and camera shots. app/Road.tsx builds the surface and markings from the same frames as the vehicle. The vehicle uses local +X forward. Keep wheel pivots outside the optional Body group, which receives suspension and roll. Front wheel pivots have positive local X. The cab and passenger are procedural approximations.

The default buildings and trees are placed relative to the curve and checked against the road. Replacement environment files use world coordinates. Validate their clearances against the debug line and camera views, including on slopes. The procedural ground extends laterally from the road and is intended for broad bends, not hairpins or overlapping roads.
