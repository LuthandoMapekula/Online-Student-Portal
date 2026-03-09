---
tags:
  - readme
date: 2026-03-09T14:45:00
version: v1.2.0
status: backlog
priority: low
updated: 2026-03-09T14:45:00
---
# Online Student Portal
High Data-Density with reduced cognitive load.

---
[[Git]] Online Student Project: University Student Portal Website version 2


## Technical write-up
Campus has requested for a new university student portal website challenge. The website should have 3 pages; dashboard with dp per subject and upcoming assessments, Academic record page, service request form.
Key Features:
- Content Prioritization: Implementation of progressive disclosure to manage data density without cluttering the interface.
- Interactive UX: Real-time JS form validation to give users instant feedback.
- Responsive Design: Seamless transition from mobile to desktop.

### Technology Architecture
- HTML5
	- Design feature: Semantic html for searching for portal from google
- CSS3
	- Design feature: should be able to be seen on phone, tablet and laptop
- Vanilla JavaScript
	- Design feature: interactive forms that turn red when information is incorrect without having to load the form.

### Design Directions
Core design principles in order to reduce "data density" without overwhelming the everyday student. 
- Simple and Minimalist. Easy to navigate.
- Visual Hierarchy (60-30-10 Rule) 
	- 60%: Neutral space
	- 30%: Secondary content
	- 10%: Accent colors/Action Required
- Familiar Patterns to reduce cognitive load. 
	- Navigation bar, Header, Footer all the same on all pages and similar to university Handbook
- Hide unnecessary information, Progressive Disclosure. Keep the important information at the top, this allows the site to be data dense but not overwhelming to the student. They can log on to see the most important dates and marks or log on to see the details of a specific subject. 
Color Palette
- Red: Danger = DP below Exam Entrance Mark, Exam Mark below Pass Mark, Combined Marks Fail, or Supplementary exam upcoming.
- Yellow or amber: exchange for Neon variant for calendar?
- Green: 80-90% test, exam, dp. Overlay green or green icon if on track for cum-laude.
- Blue: Specific Navy Blue: Notices? or calendar events? maybe switch with yellow for clarity.
- University Colors: For actual website
	- Black & White
	- Orange & Yellow
- Degrees of color?

Roadmap:
- Wireframe 4 pages
	- Log-in
	- Landing
	- Academic Record
	- Service Request
- HTML Structure
	- Semantic Tagging
	- [ ] Login
		- [ ] Minimal-Centered form.
		- [ ] autocomplete feature for browser password managers
	- [ ] Dashboard
		- [ ] section 1: Calendar 
			- [ ] Class times
			- [ ] Tests and Exams
		- [ ] section 2: Main Score Cards
			- [ ] Hero Section/Pseudo-Header
		- [ ] section 3: Registered subjects + DP.
	- [ ] Academic Record
		- [ ] Simple Table 
	- [ ] Help
		- [ ] form id=request form
		- [ ] To: preloaded user can select
		- [ ] from: preloaded user does not select
		- [ ] text area or buttons
			- [ ] Request meeting: can pull up calendar or show office times
			- [ ] Important query types ie exams auto cc HOD.
- Base Styling 
	- CSS Grid/Flexbox
- JS logic
	- Form Validation & Event listeners
- Polish and Push
	- Debugging & Testing
	- Accessibility check
	- Deploy
## Getting Started
### Prerequisite
To build this, you can prepare the following:
- Code editor: VS Code 
- Browser: Chrome, Firefox, Edge, Safari
### Setup

