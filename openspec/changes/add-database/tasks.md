## 1. Work
- [x] 1.1 Create the Firebase project and an empty, locked database
- [x] 1.2 Draft `firestore.rules` and `scripts/push-profiles.js`
- [x] 1.3 Test the rules in the Firestore emulator (`npm run test:rules`)
- [x] 1.3b Publish the rules
- [x] 1.4 Load the profiles: `gcloud auth application-default login`, then `node scripts/push-profiles.js`
- [ ] 1.5 Read profiles from Firestore in `src/lib/profiles.js`, JSON as fallback
