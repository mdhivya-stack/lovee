# Valentine's Day Website Specification

## Project Overview
- **Project Name**: Valentine's Day Memories
- **Type**: Multi-page responsive website
- **Core Functionality**: A three-page Valentine's Day website showcasing memories, long-distance relationship, and Valentine's wishes with anime-style illustrations
- **Target Users**: Anyone wanting to celebrate Valentine's Day with a special person

## UI/UX Specification

### Layout Structure
- **Navigation**: Fixed top navbar with page links (Memories, LDR, Valentine's Wish)
- **Page Sections**: 
  - Header with page title
  - Main content area with image gallery/cards
  - Caption area at bottom
  - Footer with simple copyright
- **Responsive Breakpoints**:
  - Mobile: < 768px (single column)
  - Tablet: 768px - 1024px (two columns)
  - Desktop: > 1024px (three columns for gallery)

### Visual Design
- **Color Palette**:
  - Primary: #FFB6C1 (Light Pink)
  - Secondary: #FF69B4 (Hot Pink)
  - Accent: #FFC0CB (Pink)
  - Background: #FFF0F5 (Lavender Blush)
  - Text: #8B4557 (Dark Rose)
  - White: #FFFFFF
  
- **Typography**:
  - Headings: 'Pacifico', cursive (cute romantic font)
  - Body: 'Quicksand', sans-serif (soft readable font)
  - Font sizes: H1: 2.5rem, H2: 2rem, Body: 1rem
  
- **Spacing**:
  - Section padding: 40px 20px
  - Card margins: 20px
  - Element gaps: 15px
  
- **Visual Effects**:
  - Soft shadows on cards: 0 4px 15px rgba(255, 105, 180, 0.3)
  - Rounded corners: 15px - 25px
  - Heart pattern background (CSS)
  - Hover effects with scale transform

### Components
1. **Navigation Bar**
   - Fixed position, pink background
   - Links with hover underline effect
   - Mobile: hamburger menu
   
2. **Memory Cards** (Page 1 & 2)
   - Image container with rounded corners
   - Caption below each image
   - Hover: slight scale up + shadow increase
   
3. **Floating Hearts Animation** (Page 3)
   - CSS keyframe animation
   - Hearts floating from bottom to top
   - Various sizes and positions
   
4. **Surprise Button** (Page 3)
   - Pink button with heart icon
   - Click reveals hidden message with fade-in
   - Pulse animation on button

## Functionality Specification

### Core Features
1. **Page Navigation**: Three HTML pages with smooth transitions
2. **Image Gallery**: Display anime-style placeholder images
3. **Floating Hearts**: Continuous CSS animation on Page 3
4. **Surprise Reveal**: Button click toggles message visibility
5. **Responsive Layout**: Adapts to all screen sizes

### User Interactions
- Click nav links to switch pages
- Hover on cards for visual feedback
- Click surprise button to reveal message
- Scroll to see floating hearts on Page 3

### Edge Cases
- Images fail to load: show placeholder background
- JavaScript disabled: message always visible
- Small screens: stacked layout

## Acceptance Criteria
1. ✓ Three separate pages accessible via navigation
2. ✓ Pink background with heart pattern visible
3. ✓ Each page has appropriate images (placeholders)
4. ✓ Captions displayed on Pages 1 and 2
5. ✓ Floating hearts animation on Page 3
6. ✓ Surprise button reveals message on click
7. ✓ Site is mobile-responsive
8. ✓ Soft pastel colors throughout
9. ✓ Cute fonts applied (Pacifico, Quicksand)
10. ✓ Rounded corners on cards and buttons

## File Structure
```
/valentine-website/
  ├── index.html      (Page 1: Memories)
  ├── ldr.html        (Page 2: Long Distance)
  ├── valentine.html  (Page 3: Valentine's Wish)
  ├── styles.css      (All styling)
  └── script.js       (Functionality)
```

## Image Placeholders
Using placeholder images from picsum.photos with anime-style descriptions for users to replace:
- Page 1: School scene, friends sitting, cherry blossoms hug
- Page 2: Phone chat, video call on laptop
