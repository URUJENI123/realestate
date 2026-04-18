# Real Estate App Fix TODO

## Steps from approved plan:

### 1. Create missing UI components ✓
- [x] Create `components/ui/theme-provider.tsx` with ThemeContext
- [x] Implement basic `components/ui/toast.tsx`, `use-toast.ts`, `toaster.tsx`

### 2. Fix theme constants ✓
- [x] Edit `src/constants/theme.ts`: add FONTS export, 'dark' colors

### 3. Install dependencies
- [ ] `npx expo install expo-linear-gradient lucide-react-native`
- [ ] `npm install`

### 4. Fix app layout imports
- [ ] Edit `app/_layout.tsx` imports once components ready

### 5. Fix style responsive objects
- [ ] Update styles in app/*.tsx and src/screens/* to use Platform.select()

### 6. Lint and test
- [ ] `npm run lint -- --fix`
- [ ] `expo start`

**Progress: Step 1 complete, moving to step 2**

