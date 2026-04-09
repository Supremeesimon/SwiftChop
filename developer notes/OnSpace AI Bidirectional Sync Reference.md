# OnSpace AI - Bidirectional GitHub Sync Reference

## Overview
This document contains reference information about OnSpace AI's bidirectional GitHub sync capabilities for the SwiftChop project.

**Context**: SwiftChop was originally built on OnSpace AI platform. Due to cost considerations, the repository has been moved to local development. This document serves as a reference for potentially re-enabling bidirectional sync in the future.

---

## What is OnSpace AI?

OnSpace AI is a no-code AI app builder platform that allows users to create applications using agentic AI. Key features include:
- Free, no-code platform for building AI applications
- Generates clean, maintainable code
- Supports one-click exports to App Store and Google Play
- Real-time data synchronization
- PostgreSQL database with full SQL support
- File storage capabilities
- Secure authentication system

**Links**:
- Website: https://www.onspace.ai/
- Documentation: https://docs.onspace.ai/
- GitHub: https://github.com/OnSpaceAI

---

## Bidirectional GitHub Sync

### How It Works

The bidirectional sync allows code changes to flow both ways between OnSpace AI and GitHub:

**OnSpace AI → GitHub:**
1. Edits made in OnSpace AI create automatic commits
2. Commits are pushed to GitHub repository's default branch via GitHub API
3. Repository commit history updates instantly
4. Auto-generated commit messages describe the changes

**GitHub → OnSpace AI:**
1. GitHub webhooks notify OnSpace AI of incoming commits
2. OnSpace AI pulls latest changes from the default branch
3. Editor refreshes to reflect new code state
4. File tree and code view update automatically

### Key Features

1. **Complete Code Ownership**
   - Project becomes a standard application codebase
   - No proprietary formats or platform dependencies
   - Clean, portable code that can be taken anywhere

2. **Automatic Version Control**
   - Every change instantly committed with full audit trail
   - Roll back to any previous version
   - Complete history tracking

3. **Professional Developer Workflows**
   - Pull requests and code reviews
   - Issue tracking
   - Works with preferred IDEs
   - Industry-standard GitHub practices

4. **Deployment Freedom**
   - Web apps: Vercel, Netlify, AWS
   - Mobile apps: App Store, Google Play
   - Full-stack: Any cloud platform
   - Not tied to OnSpace AI hosting

5. **Enterprise Integration**
   - GitHub Actions for automated testing/building/deployment
   - Security scanning
   - Performance monitoring
   - Integration with existing development workflows

---

## Technical Implementation

### Repository Operations

**Default Branch Strategy:**
- OnSpace AI tracks only the repository's default branch
- Simplifies sync model for reliability
- Aligns with CI/CD best practices
- Prevents complex merge scenarios in the editor

**Feature Branch Workflow:**
- External commits to feature branches remain invisible in OnSpace AI
- Changes only appear when merged to the default branch

### Under the Hood

OnSpace AI operates as a Git client that communicates directly with GitHub's API, making standard Git operations on your behalf. It does NOT reinvent version control.

---

## Setup Process (For Future Reference)

### Prerequisites
- GitHub Account
- OnSpace AI Project in editor
- Repository permissions in GitHub account/organization

### Step-by-Step Setup

1. **Start GitHub Connection**
   - Click GitHub icon in top-right corner of OnSpace AI editor
   - Select "Connect GitHub"

2. **Initial Authorization**
   - Redirected to GitHub's authorization page
   - Select GitHub account to authorize OnSpace AI
   - Grant permissions:
     - Verify GitHub identity
     - Know which resources you can access
     - Act on your behalf
   - Click "Authorize onspace.ai"

3. **Select Organization**
   - Choose between personal account or organizations from dropdown

4. **Install GitHub App**
   - Choose repository access level:
     - All repositories (recommended)
     - Only select repositories
   - Click "Install & Authorize"

5. **Connect Your Project**
   - Select preferred GitHub account/organization
   - Click "Connect Project" to create repository and establish connection

6. **Verify Connection**
   - Status changes to "Connected" with green indicator
   - Repository path displayed (e.g., username/ProjectName)
   - "Edit in VS Code" option becomes available

### Repository Privacy
- Repositories created through OnSpace AI are **private by default**
- Code accessible only to you and invited collaborators

---

## Benefits for SwiftChop Project

### Why We Moved Away
- Cost considerations (OnSpace AI too expensive for current needs)
- Desire for more control over development environment
- Local development flexibility

### Potential Future Use Cases
1. **Rapid Prototyping**: Use OnSpace AI for quick feature experiments
2. **AI-Assisted Development**: Leverage agentic AI for code generation
3. **Collaboration**: Allow non-technical team members to contribute via OnSpace AI
4. **Mobile App Publishing**: Utilize one-click publishing to App Store/Google Play
5. **Backup & Version Control**: Automatic commits and version history

### Considerations for Re-enabling Sync
1. Ensure default branch matches between local and OnSpace AI
2. Coordinate work to avoid conflicts between local IDE and OnSpace AI
3. Use feature branches locally, merge to default branch for sync
4. Monitor commit history for sync-related issues
5. Consider cost vs. benefits for the team

---

## Current Status

- ✅ Repository cloned locally
- ✅ GitHub CLI authenticated (as Supremeesimon)
- ⏸️ Bidirectional sync: Not currently active
- 📝 Ready to re-enable sync when needed

---

## Resources

- **OnSpace AI Documentation**: https://docs.onspace.ai/
- **GitHub Integration Docs**: https://docs.onspace.ai/integrations/github-integration
- **OnSpace AI GitHub**: https://github.com/OnSpaceAI
- **SwiftChop Repository**: https://github.com/lotam0829-sys/SwiftChop.git

---

*Last updated: 2026-04-08*
