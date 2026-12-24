# Version Control with Git & GitHub — Complete Tutorial

> A practical, beginner-to-intermediate guide for learning version control and applying it to data analytics projects.
>
> This tutorial follows the Git & GitHub learning path in the **Analyst Career Plan - Master Document** and expands its topics into a hands-on reference.

---

## Table of Contents

1. [Learning goals](#1-learning-goals)
2. [What is version control?](#2-what-is-version-control)
3. [Git vs GitHub](#3-git-vs-github)
4. [How Git works](#4-how-git-works)
5. [Install Git](#5-install-git)
6. [Configure Git](#6-configure-git)
7. [Create your first repository](#7-create-your-first-repository)
8. [The daily Git workflow](#8-the-daily-git-workflow)
9. [Staging and commits](#9-staging-and-commits)
10. [Inspect changes and history](#10-inspect-changes-and-history)
11. [Branches](#11-branches)
12. [Merging and merge conflicts](#12-merging-and-merge-conflicts)
13. [Working with GitHub remotes](#13-working-with-github-remotes)
14. [Push, fetch and pull](#14-push-fetch-and-pull)
15. [GitHub repositories, README files and pull requests](#15-github-repositories-readme-files-and-pull-requests)
16. [Forking and contributing to projects](#16-forking-and-contributing-to-projects)
17. [Undoing mistakes safely](#17-undoing-mistakes-safely)
18. [Stashing unfinished work](#18-stashing-unfinished-work)
19. [The `.gitignore` file](#19-the-gitignore-file)
20. [Moving, renaming and deleting files](#20-moving-renaming-and-deleting-files)
21. [Tags and releases](#21-tags-and-releases)
22. [Rebase and cherry-pick](#22-rebase-and-cherry-pick)
23. [GitHub collaboration workflow](#23-github-collaboration-workflow)
24. [A data analyst's Git workflow](#24-a-data-analysts-git-workflow)
25. [Recommended project structure](#25-recommended-project-structure)
26. [Common errors and troubleshooting](#26-common-errors-and-troubleshooting)
27. [Best practices](#27-best-practices)
28. [Command cheat sheet](#28-command-cheat-sheet)
29. [Hands-on exercises](#29-hands-on-exercises)
30. [Knowledge check](#30-knowledge-check)
31. [Learning roadmap and references](#31-learning-roadmap-and-references)

---

## 1. Learning goals

By the end of this tutorial, you should be able to:

- Explain why version control matters and distinguish Git from GitHub.
- Install Git and configure your identity.
- Create, clone and manage repositories.
- Understand the working directory, staging area and commit history.
- Write useful commits and inspect changes.
- Create branches, merge work and resolve basic conflicts.
- Connect a local repository to GitHub and synchronize changes.
- Use pull requests and forks to collaborate.
- Recover from common mistakes using restore, revert, reset and reflog.
- Use stash, tags and `.gitignore`.
- Apply Git to SQL scripts, Python notebooks, Power BI documentation, Excel analysis and portfolio projects.

**Suggested prerequisite:** basic familiarity with folders, files and using a terminal. You do not need to be an experienced programmer.

---

## 2. What is version control?

Version control is a system for recording changes to files over time. It helps you answer questions such as:

- What changed?
- When did it change?
- Who made the change?
- Why was it changed?
- Which version was working before the latest edit?

Imagine maintaining a sales analysis project. You edit a SQL query, update a Python cleaning script and revise a dashboard description. Without version control, you might save files such as:

```text
analysis_final.xlsx
analysis_final_v2.xlsx
analysis_final_latest.xlsx
analysis_final_latest_revised.xlsx
```

This quickly becomes confusing. A version control system keeps a meaningful history and lets you return to earlier project states.

### Why version control is useful

1. **History:** see how a project evolved.
2. **Recovery:** restore or reverse changes when something breaks.
3. **Collaboration:** multiple people can work on a project.
4. **Experimentation:** develop a feature on a separate branch without destabilizing the main version.
5. **Accountability:** commits record an author, timestamp and message.
6. **Reproducibility:** keep analysis scripts and documentation in a traceable state.

Version control is useful beyond software development. Analysts can track SQL scripts, Python code, documentation, project configuration and small text-based datasets.

> Git is excellent for text-based files. Large binary files such as `.pbix`, `.xlsx` and images do not merge like source code. Consider file size, privacy and the team's storage policy before tracking them.

---

## 3. Git vs GitHub

### Git

Git is a **distributed version control system**. It runs on your computer and records project history in a repository.

Most everyday Git operations—checking status, staging, committing, branching and viewing history—work locally.

### GitHub

GitHub is an online platform for hosting Git repositories. It adds collaboration features such as:

- Remote repository hosting
- Pull requests and code reviews
- Issues and project discussions
- Branch protection and access controls
- Releases
- Automation through GitHub Actions

Git can also work with other hosting platforms, including GitLab and Bitbucket.

| Term | Meaning |
|---|---|
| Git | Version control software |
| GitHub | Online service for hosting Git repositories and collaborating |
| Repository (repo) | Project folder and its tracked history |
| Local repository | Repository on your computer |
| Remote repository | Repository hosted elsewhere, such as GitHub |
| Commit | A saved snapshot in project history |
| Push | Send local commits to a remote |
| Fetch | Download remote updates without integrating them |
| Pull | Fetch and integrate remote updates |
| Clone | Copy a remote repository, including its history |

**Remember:** `commit` does not upload work to GitHub. `push` does.

---

## 4. How Git works

Git's everyday workflow has three important areas:

```text
Working directory  ->  Staging area  ->  Local repository  ->  Remote repository
     edit files          git add           git commit             git push
```

### 4.1 Working directory

The files and folders you see and edit on your computer. Changes here are not automatically included in the next commit.

### 4.2 Staging area (index)

A preparation area. You choose which changes should go into the next commit with `git add`.

Staging is useful when you have made several unrelated changes but want to save them as separate logical commits.

### 4.3 Local repository

Git stores commits and project history in the hidden `.git` directory. A commit records a snapshot of the staged project state and metadata.

### 4.4 Remote repository

A copy hosted on a service such as GitHub. You share commits with it using `push`, and receive other people's commits using `fetch` or `pull`.

### The core cycle

```bash
# 1. Inspect your project
git status

# 2. Stage selected changes
git add analysis.sql

# 3. Review what is staged
git diff --staged

# 4. Save a commit locally
git commit -m "Add monthly sales query"

# 5. Share committed work
git push
```

Git tracks content and history; it does not simply make a separate full folder copy for every commit.

---

## 5. Install Git

Download Git from the official website:

- https://git-scm.com/downloads

### Windows

1. Download the Windows installer.
2. Run the installer.
3. The recommended settings are suitable for most beginners.
4. Ensure Git is available from the terminal. Git Bash is also installed with the standard Windows installer.
5. Open Git Bash, PowerShell or Windows Terminal.

### macOS

With Homebrew:

```bash
brew install git
```

Alternatively, use the installer linked from the official Git website.

### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install git
```

### Verify the installation

```bash
git --version
```

You should see an installed Git version, for example:

```text
git version 2.x.x
```

If the command is not recognized, restart the terminal. On Windows, check that Git was added to PATH during installation.

---

## 6. Configure Git

Git records an author name and email address in commits. Set these before making your first commit.

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Use the email address associated with your GitHub account if you want your commits to be associated with that account. GitHub also offers a private `noreply` email address.

### View configuration

```bash
git config --list
git config user.name
git config user.email
```

### Configuration levels

| Level | Command | Scope |
|---|---|---|
| System | `git config --system` | All users on the computer |
| Global | `git config --global` | Your user account |
| Local | `git config --local` | Current repository only |

Local configuration takes precedence over global configuration, which takes precedence over system configuration.

Set a default branch name for new repositories:

```bash
git config --global init.defaultBranch main
```

Set Visual Studio Code as the editor (if installed):

```bash
git config --global core.editor "code --wait"
```

Remove a configuration value:

```bash
git config --global --unset user.name
```

---

## 7. Create your first repository

A repository is a folder whose project history is tracked by Git.

### Step 1: Create a project folder

```bash
mkdir git-practice
cd git-practice
```

`mkdir` creates a directory; `cd` moves into it.

### Step 2: Initialize Git

```bash
git init
```

Git creates a hidden `.git` directory. Do not manually edit or delete this directory.

### Step 3: Check the repository

```bash
git status
```

Git reports the current branch and any untracked or modified files.

### Step 4: Create a file

For example, create `notes.md` using your editor and add:

```markdown
# My Git Practice

I am learning version control.
```

### Step 5: Check status again

```bash
git status
```

The new file is shown as untracked. Git can see it, but it is not yet part of the repository history.

### Step 6: Stage and commit

```bash
git add notes.md
git commit -m "Add learning notes"
```

### Step 7: View history

```bash
git log --oneline
```

You have created your first commit.

### Clone an existing repository

If a project already exists on GitHub, use `git clone` instead of `git init`:

```bash
git clone https://github.com/OWNER/REPOSITORY.git
cd REPOSITORY
```

Clone downloads the repository and its available history and configures a remote named `origin`.

---

## 8. The daily Git workflow

A reliable routine is:

1. Check which branch you are on.
2. Get the latest shared changes.
3. Edit files.
4. Inspect changes.
5. Stage only the intended files.
6. Review the staged changes.
7. Commit with a clear message.
8. Push commits to the remote.

Useful commands:

```bash
git status
git branch --show-current
git pull
git diff
git add <file>
git diff --staged
git commit -m "Describe the change"
git push
```

Do not blindly stage everything. Check `git status` first, especially when working with data, credentials or generated files.

---

## 9. Staging and commits

### 9.1 Stage a single file

```bash
git add analysis.sql
```

### 9.2 Stage several files

```bash
git add analysis.sql README.md
```

### 9.3 Stage all changes

```bash
git add -A
```

This stages additions, modifications and deletions throughout the working tree.

`git add .` stages changes under the current directory and below it. `git add -A` is a useful explicit choice when you intend to stage all repository changes.

### 9.4 Unstage a file

If you staged something by mistake:

```bash
git restore --staged analysis.sql
```

This removes it from the staging area but keeps your edits in the working directory.

### 9.5 Commit staged changes

```bash
git commit -m "Add customer retention analysis"
```

A commit is a named checkpoint in project history. It includes the staged state, author information, timestamp and commit message.

### 9.6 Commit tracked changes without an explicit add

```bash
git commit -a -m "Update existing SQL query"
```

This automatically stages modifications and deletions to already tracked files. It does **not** include new untracked files.

### 9.7 Amend the latest commit

```bash
git commit --amend
```

This lets you edit the latest commit message or include additional staged changes. Avoid amending a commit that has already been shared unless you understand the consequences and have coordinated with collaborators: amending replaces the commit with a new one.

### Writing good commit messages

A good message explains the change, not merely that a change happened.

| Weak message | Better message |
|---|---|
| `update` | `Update monthly revenue query` |
| `changes` | `Add missing customer segment column` |
| `final` | `Document dashboard KPI definitions` |
| `fix` | `Fix null handling in sales cleaning script` |

Keep commits focused on one logical change.

---

## 10. Inspect changes and history

### 10.1 Check status

```bash
git status
git status --short
```

Short status is useful for a compact view of changed files.

### 10.2 View unstaged changes

```bash
git diff
```

Shows changes in the working directory that have not been staged.

### 10.3 View staged changes

```bash
git diff --staged
```

Shows what will be included in the next commit.

### 10.4 Compare two commits

```bash
git diff <commit-1> <commit-2>
```

For example:

```bash
git diff HEAD~1 HEAD
```

`HEAD~1` means the parent of the current commit.

### 10.5 View commit history

```bash
git log
git log --oneline
git log --oneline --graph --decorate --all
```

The graph view is especially useful when branches have diverged.

### 10.6 Inspect a commit

```bash
git show <commit-hash>
```

Shows commit metadata and its changes.

### 10.7 Filter history

```bash
git log --author="Your Name"
git log --since="2 weeks ago"
git log --stat
```

### 10.8 Find who last changed each line

```bash
git blame analysis.sql
git blame -L 10,25 analysis.sql
```

`git blame` identifies the last commit that changed each line. It is a history investigation tool, not a way to assign fault.

---

## 11. Branches

A branch is an independent line of development. Branches let you work on a feature, experiment or fix without immediately changing the main branch.

A common convention is:

- `main`: stable project version
- `feature/...`: new functionality or analysis
- `fix/...`: bug fixes
- `docs/...`: documentation changes

### List branches

```bash
git branch
git branch -a
```

### Create a branch

```bash
git branch feature-sales-analysis
```

### Create and switch in one command

```bash
git switch -c feature-sales-analysis
```

### Switch branches

```bash
git switch main
git switch feature-sales-analysis
```

Older tutorials may use `git checkout`. The modern `git switch` command is clearer for branch switching.

### Rename a branch

```bash
git branch -m old-name new-name
```

### Delete a merged local branch

```bash
git branch -d feature-sales-analysis
```

Force deletion (`-D`) can discard a branch that Git does not consider safely merged. Use it only after checking that you no longer need the work.

### Delete a remote branch

```bash
git push origin --delete feature-sales-analysis
```

### Typical branch example

```bash
git switch main
git pull
git switch -c feature-customer-segmentation

# Edit files, then:
git add .
git commit -m "Add customer segmentation analysis"
git push -u origin feature-customer-segmentation
```

The `-u` option sets the upstream tracking branch so later `git push` and `git pull` commands can usually omit the remote and branch names.

---

## 12. Merging and merge conflicts

Merging combines changes from one branch into another.

### 12.1 Merge a feature branch into main

First switch to the destination branch, then merge:

```bash
git switch main
git pull
git merge feature-sales-analysis
```

After a successful merge, the feature branch can usually be deleted:

```bash
git branch -d feature-sales-analysis
```

### 12.2 Common merge styles

```bash
git merge feature-branch
git merge --no-ff feature-branch
git merge --squash feature-branch
```

- **Fast-forward:** Git moves the destination branch pointer forward when history allows it.
- **No fast-forward:** creates a merge commit even when fast-forwarding is possible.
- **Squash:** stages the combined changes as one new change; you then create a commit.

### 12.3 What is a merge conflict?

A conflict occurs when Git cannot automatically combine changes—for example, when two branches edit the same lines differently.

Git marks the conflicted area in the file:

```text
<<<<<<< HEAD
Revenue = Sales - Returns
=======
Revenue = Sales
>>>>>>> feature-branch
```

These markers indicate the competing versions. They are not valid final content and must be removed.

### 12.4 Resolve a conflict

1. Run `git status` to identify conflicted files.
2. Open each file.
3. Decide what the correct combined content should be.
4. Remove conflict markers.
5. Save and test the file.
6. Stage the resolved file.
7. Complete the merge commit if Git has not completed it automatically.

```bash
git status
# Edit the conflicted file(s)
git add analysis.sql
git commit
```

To cancel an in-progress merge:

```bash
git merge --abort
```

**Important:** do not choose “ours” or “theirs” blindly. In an analytics project, one branch may contain an important business-rule correction.

---

## 13. Working with GitHub remotes

A remote is a named reference to another repository.

The common remote name is `origin`.

### View configured remotes

```bash
git remote -v
```

### Add a remote

```bash
git remote add origin https://github.com/USERNAME/REPOSITORY.git
```

### Change a remote URL

```bash
git remote set-url origin https://github.com/USERNAME/REPOSITORY.git
```

### Rename a remote

```bash
git remote rename origin upstream
```

### Remove a remote

```bash
git remote remove origin
```

Removing a remote does not delete the online repository or your local commits. It only removes that remote reference from the local configuration.

### Connect an existing local project to a new GitHub repository

Create an empty repository on GitHub first, then:

```bash
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git branch -M main
git push -u origin main
```

If GitHub created a README, license or other initial commit, the remote may already have history. In that case, fetch and integrate the remote history before pushing rather than overwriting it.

---

## 14. Push, fetch and pull

These commands synchronize local and remote repositories.

### 14.1 Push

Push uploads local commits to a remote:

```bash
git push
git push -u origin main
git push origin feature-sales-analysis
```

The first push of a new branch often uses `-u` to establish tracking.

### 14.2 Fetch

Fetch downloads remote references and objects but does not merge them into your current branch or change your working files:

```bash
git fetch
git fetch origin
```

Inspect what arrived:

```bash
git log --oneline HEAD..origin/main
git diff HEAD origin/main
```

### 14.3 Pull

Pull fetches remote updates and integrates them into the current branch:

```bash
git pull
git pull origin main
```

Conceptually, pull is fetch plus an integration step (commonly merge; it can be configured to rebase).

### Fetch vs pull

| Command | Downloads remote updates | Integrates into current branch |
|---|---:|---:|
| `git fetch` | Yes | No |
| `git pull` | Yes | Yes |

A cautious routine is to fetch, inspect, then merge:

```bash
git fetch origin
git log --oneline HEAD..origin/main
git diff HEAD origin/main
git merge origin/main
```

---

## 15. GitHub repositories, README files and pull requests

### 15.1 Create a GitHub repository

1. Sign in to https://github.com/.
2. Select **New repository**.
3. Enter a repository name and description.
4. Choose public or private visibility.
5. Add a README if appropriate.
6. Add a `.gitignore` template if relevant.
7. Choose a license if you intend to publish reusable work.
8. Create the repository.

A **public** repository can be viewed by anyone. A **private** repository restricts access to authorized people. Do not publish confidential business data merely because a repository is private.

### 15.2 What is a README?

A `README.md` is the front page of a repository. It commonly explains:

- What the project does
- Why it exists
- What tools are used
- How folders are organized
- How to run or reproduce the work
- What results or deliverables are included
- Data sources, limitations and contact or contribution information

GitHub renders Markdown files such as `README.md`.

### 15.3 What is a pull request (PR)?

A pull request proposes merging changes from one branch into another. It gives collaborators a place to:

- Review a diff
- Ask questions
- Suggest improvements
- Run automated checks
- Approve and merge the work

A typical PR flow:

1. Push a feature branch.
2. Open the repository on GitHub.
3. Select **Compare & pull request** (or open a pull request manually).
4. Choose the base branch (often `main`) and compare branch.
5. Write a descriptive title and summary.
6. Explain testing and any relevant screenshots or results.
7. Request reviewers.
8. Address feedback by committing and pushing more changes to the same branch.
9. Merge after approval and required checks.
10. Delete the feature branch if it is no longer needed.

A PR is a collaboration and review process; it is not the same thing as a Git commit.

---

## 16. Forking and contributing to projects

A **fork** is a GitHub-hosted copy of someone else's repository under your account. It is useful when you do not have permission to push directly to the original repository.

A **clone** is the local copy on your computer.

### Typical fork workflow

1. Open the original GitHub repository.
2. Click **Fork**.
3. Clone your fork:

```bash
git clone https://github.com/YOUR-USERNAME/PROJECT.git
cd PROJECT
```

4. Add the original repository as `upstream`:

```bash
git remote add upstream https://github.com/ORIGINAL-OWNER/PROJECT.git
git remote -v
```

Common convention:

- `origin`: your fork (you can push to it)
- `upstream`: original project (usually fetch from it)

5. Create a branch:

```bash
git switch -c docs/improve-readme
```

6. Make and commit your changes:

```bash
git add README.md
git commit -m "Improve project documentation"
```

7. Push to your fork:

```bash
git push -u origin docs/improve-readme
```

8. Open a pull request from your fork's branch to the original repository.

### Keep your fork updated

```bash
git fetch upstream
git switch main
git merge upstream/main
git push origin main
```

Follow the original project's contribution instructions. Some projects use `master` or another default branch instead of `main`.

---

## 17. Undoing mistakes safely

Undo commands differ in what they change. Before running one, inspect:

```bash
git status
git log --oneline --decorate -5
git diff
git diff --staged
```

### 17.1 Discard unstaged edits to a file

```bash
git restore analysis.sql
```

This replaces the working file with its staged version (or the current commit version if there is no staged version). Uncommitted edits discarded this way are not recoverable through normal Git history. Use carefully.

### 17.2 Unstage a file but keep its edits

```bash
git restore --staged analysis.sql
```

### 17.3 Revert a commit (safe for shared history)

```bash
git revert <commit-hash>
git revert HEAD
```

Revert creates a new commit that reverses the changes from an earlier commit. This preserves existing history and is generally the safer option for commits already shared with others.

If a revert has conflicts, resolve them and continue:

```bash
git status
# Resolve the conflicted files
git add <file>
git revert --continue
```

Cancel an in-progress revert:

```bash
git revert --abort
```

### 17.4 Reset commits (rewrites the current branch position)

```bash
git reset --soft HEAD~1
git reset --mixed HEAD~1
git reset --hard HEAD~1
```

| Mode | Commit pointer | Staging area | Working files |
|---|---|---|---|
| `--soft` | Moves back | Keeps changes staged | Keeps changes |
| `--mixed` (default) | Moves back | Unstages changes | Keeps changes |
| `--hard` | Moves back | Resets | Discards tracked changes |

**Warning:** `git reset --hard` can permanently discard uncommitted work. Do not use it casually. Avoid resetting commits that teammates may already have based work on.

### 17.5 Recover a commit reference with reflog

```bash
git reflog
```

The reflog records recent movements of local references such as `HEAD`. If a commit seems lost after a reset, identify its hash in the reflog and inspect it:

```bash
git show <commit-hash>
```

You can create a recovery branch at that commit:

```bash
git branch recovery <commit-hash>
```

Reflog is local and entries eventually expire; it is not a substitute for backups.

### 17.6 Amend vs revert vs reset

- **Amend:** correct the latest local commit.
- **Revert:** undo an earlier commit by adding a new commit; preferred for shared history.
- **Reset:** move the current branch pointer; mainly for local history cleanup.
- **Restore:** discard or unstage file-level changes.

---

## 18. Stashing unfinished work

A stash temporarily stores tracked changes so you can switch tasks without making a work-in-progress commit.

### Save changes

```bash
git stash
```

By default, tracked staged and unstaged changes are included. New untracked files are not included unless you use:

```bash
git stash -u
```

### Add a message

```bash
git stash push -m "WIP: customer segmentation"
```

### List stashes

```bash
git stash list
```

### Inspect a stash

```bash
git stash show
git stash show -p
```

### Apply the latest stash and keep it

```bash
git stash apply
```

### Apply a specific stash

```bash
git stash apply stash@{1}
```

### Apply and remove the latest stash

```bash
git stash pop
```

### Delete a stash

```bash
git stash drop stash@{0}
```

### Delete all stashes

```bash
git stash clear
```

This is destructive. Check the stash list before clearing it.

### Create a branch from a stash

```bash
git stash branch new-feature stash@{0}
```

**Best practice:** stashes are temporary storage, not long-term backups. Commit work when it reaches a coherent state.

---

## 19. The `.gitignore` file

`.gitignore` tells Git which untracked files and folders to ignore. The `.gitignore` file itself should normally be committed so that collaborators share the same rules.

Create a `.gitignore` file in the repository root.

Example for a data analytics project:

```gitignore
# Environment variables and secrets
.env
.env.*
!.env.example

# Python
__pycache__/
*.py[cod]
.venv/
venv/

# Jupyter
.ipynb_checkpoints/

# Logs and temporary files
*.log
temp/
tmp/

# Editor and operating system files
.vscode/
.DS_Store
Thumbs.db

# Local data - review before publishing
data/raw/
data/private/
```

Adapt these rules to your project. Do not ignore files that collaborators need to reproduce the analysis.

### Common pattern syntax

| Pattern | Meaning |
|---|---|
| `*.log` | Ignore files ending in `.log` |
| `temp/` | Ignore a directory named `temp` |
| `data/*.csv` | Ignore CSV files directly under `data` |
| `# comment` | Comment |
| `!important.log` | Exception to a previous ignore rule |

### Check whether a file is ignored

```bash
git check-ignore -v path/to/file
```

### Important: `.gitignore` does not untrack files already committed

If a file is already tracked:

```bash
git rm --cached filename.txt
git commit -m "Stop tracking local file"
```

This removes it from Git's index but keeps the local file.

If a secret was committed, removing it in a later commit is not enough: it remains in repository history. Revoke or rotate the exposed credential immediately and follow the hosting provider's guidance for removing sensitive data from history.

---

## 20. Moving, renaming and deleting files

### Delete a tracked file

```bash
git rm notes.txt
```

This deletes the file and stages the deletion.

### Remove from Git but keep the local file

```bash
git rm --cached notes.txt
```

Useful when a file should no longer be tracked.

### Remove a directory recursively

```bash
git rm -r old-folder
```

### Rename or move a file

```bash
git mv old-name.sql new-name.sql
git mv report.sql sql/report.sql
```

Then commit:

```bash
git commit -m "Organize SQL scripts"
```

Git detects renames by comparing file content; it does not store a rename as a special independent object.

---

## 21. Tags and releases

A tag is a label pointing to a particular commit. Tags are often used to mark releases or milestones.

### Create a lightweight tag

```bash
git tag v1.0
```

### Create an annotated tag

```bash
git tag -a v1.0 -m "First portfolio release"
```

Annotated tags include metadata and a message and are generally preferred for published releases.

### Tag a specific commit

```bash
git tag -a v1.1 <commit-hash> -m "Version 1.1"
```

### List and inspect tags

```bash
git tag
git show v1.0
```

### Push a tag

```bash
git push origin v1.0
git push --tags
```

Pushing commits does not automatically push every local tag.

### Delete a local tag

```bash
git tag -d v1.0
```

### Delete a remote tag

```bash
git push origin --delete v1.0
```

Use tags to identify stable project milestones, such as `v1.0-dashboard`, `v1.1-data-cleaning` or a conventional semantic version like `v1.0.0`.

---

## 22. Rebase and cherry-pick

These are useful intermediate Git tools. Learn ordinary branching, merging and conflict resolution first.

### 22.1 Rebase

Rebase reapplies commits from your current branch on top of another base commit. It can create a cleaner, more linear history.

```bash
git switch feature-branch
git fetch origin
git rebase origin/main
```

If conflicts occur:

```bash
# Resolve the files, then:
git add <file>
git rebase --continue
```

Cancel the rebase:

```bash
git rebase --abort
```

Skip the current commit (only if you intentionally want to omit its changes):

```bash
git rebase --skip
```

### Interactive rebase

```bash
git rebase -i HEAD~3
```

Common actions include:

- `pick`: keep the commit
- `reword`: change its message
- `edit`: pause to amend it
- `squash`: combine it with the previous commit
- `fixup`: combine it with the previous commit, discarding its message

**Important:** rebase rewrites commit history. Do not rebase commits on which other people are already depending, especially shared public branches, unless the team explicitly coordinates it.

### 22.2 Cherry-pick

Cherry-pick applies the change introduced by a specific commit to your current branch:

```bash
git switch release-branch
git cherry-pick <commit-hash>
```

If a conflict occurs, resolve it and run:

```bash
git add <file>
git cherry-pick --continue
```

Cancel:

```bash
git cherry-pick --abort
```

Use cherry-pick selectively; it can duplicate changes across branches if used without a clear plan.

---

## 23. GitHub collaboration workflow

A simple and widely used approach is GitHub Flow:

```text
main
  |
  +---- create feature branch
              |
              +---- edit -> stage -> commit
              |
              +---- push branch
                        |
                        +---- open Pull Request
                                  |
                                  +---- review and revise
                                            |
                                            +---- merge into main
```

### Example: fix a sales report calculation

```bash
# Start from an up-to-date main branch
git switch main
git pull origin main

# Create a focused branch
git switch -c fix-sales-calculation

# Make changes to the relevant file(s)
git status
git diff

# Stage and inspect
git add sql/monthly_sales.sql
git diff --staged

# Commit
git commit -m "Fix monthly sales calculation"

# Publish the branch
git push -u origin fix-sales-calculation
```

Then open a pull request on GitHub. Explain:

- What problem was addressed?
- What changed?
- How was it checked?
- Are there assumptions or known limitations?

After review and merge:

```bash
git switch main
git pull origin main
git branch -d fix-sales-calculation
```

If the remote branch was not automatically deleted:

```bash
git push origin --delete fix-sales-calculation
```

### Pull request quality checklist

- [ ] The PR has a specific title.
- [ ] The description explains the reason for the change.
- [ ] The diff contains only relevant files.
- [ ] No credentials or private data are included.
- [ ] Tests or validation steps are described.
- [ ] Screenshots are included when they help reviewers understand a dashboard or report.
- [ ] Review feedback has been addressed.

---

## 24. A data analyst's Git workflow

Version control is valuable for analytical work because an analysis often changes as business definitions, data sources and assumptions evolve.

### 24.1 What should an analyst track?

Good candidates:

- SQL queries and stored-procedure scripts
- Python scripts and notebooks (with outputs cleaned where appropriate)
- Data-cleaning and transformation code
- Documentation and data dictionaries
- Dashboard specifications and KPI definitions
- Reusable configuration templates
- Small synthetic/sample datasets that are safe to publish

Use care with:

- Raw customer or employee data
- Personally identifiable information (PII)
- Confidential company information
- API keys, passwords and database credentials
- Large generated files
- Proprietary dashboard or workbook files

Follow organizational data governance rules. Never upload company data to a personal public repository without explicit authorization.

### 24.2 Example analytics project

Suppose you are analyzing retail sales.

```text
retail-sales-analysis/
│
├── README.md
├── .gitignore
├── requirements.txt
│
├── data/
│   ├── README.md
│   └── sample/
│
├── sql/
│   ├── 01_data_quality_checks.sql
│   ├── 02_sales_summary.sql
│   └── 03_customer_segments.sql
│
├── notebooks/
│   ├── 01_exploration.ipynb
│   └── 02_customer_analysis.ipynb
│
├── src/
│   ├── clean_data.py
│   └── visualizations.py
│
├── reports/
│   └── findings.md
│
└── dashboard/
    └── README.md
```

This structure is an example, not a mandatory standard. Adjust it to the size and tools of your project.

### 24.3 Example development sequence

```bash
git init
git branch -M main

# Add project documentation and scripts
git add README.md .gitignore sql/ src/
git commit -m "Create retail sales analysis structure"

# Work on a new analysis
git switch -c feature-customer-segmentation

# Add and validate the analysis
git add sql/03_customer_segments.sql notebooks/02_customer_analysis.ipynb
git diff --staged
git commit -m "Add customer segmentation analysis"

# Publish for review
git push -u origin feature-customer-segmentation
```

### 24.4 What about Excel and Power BI files?

Git can store `.xlsx` and `.pbix` files, but these are binary formats. Git generally cannot show meaningful line-by-line differences or automatically merge two people’s edits to the same file.

Practical approaches:

- Track documentation, SQL, Python and text-based definitions in Git.
- Keep large files out of the repository unless there is a clear reason to include them.
- Use approved shared storage or the organization's Power BI deployment/versioning process for report files.
- Record data source, refresh instructions, measures, KPI definitions and screenshots in Markdown.
- Consider Git Large File Storage (Git LFS) only when the project genuinely needs large-file versioning and the hosting limits and team workflow support it.

### 24.5 A reproducible analysis

A strong analytics repository should explain:

1. Where the data comes from (without exposing restricted data).
2. How to prepare or obtain it.
3. Which scripts or notebooks to run and in what order.
4. What assumptions and business definitions are used.
5. What outputs are generated.
6. What limitations affect interpretation.

---

## 25. Recommended project structure

A portfolio repository can be organized by project:

```text
data-analytics-portfolio/
│
├── README.md
│
├── sql/
│   └── README.md
│
├── excel/
│   └── README.md
│
├── python/
│   └── README.md
│
├── power-bi/
│   └── README.md
│
└── projects/
    ├── retail-sales-analysis/
    │   ├── README.md
    │   ├── sql/
    │   ├── notebooks/
    │   └── reports/
    │
    └── customer-churn-analysis/
        ├── README.md
        ├── src/
        └── reports/
```

Keep each project README focused on the problem, methods, tools, results and limitations. A hiring manager should be able to understand the project without guessing how to open it.

---

## 26. Common errors and troubleshooting

### `fatal: not a git repository`

You are not inside a Git repository.

```bash
pwd
ls
cd path/to/your-project
git status
```

Initialize with `git init` only if this is a new project. Otherwise, navigate to the existing repository.

### `Author identity unknown`

Configure your name and email:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### `nothing to commit, working tree clean`

Git does not see any changes to commit. Check that you edited a file in the repository and saved it.

```bash
git status
```

### `src refspec main does not match any`

Often the branch has no commit yet, or the branch name is different.

```bash
git status
git branch
```

Make an initial commit before pushing, and verify the branch name.

### `remote origin already exists`

Inspect the remote:

```bash
git remote -v
```

Update it if necessary:

```bash
git remote set-url origin https://github.com/USERNAME/REPOSITORY.git
```

### `rejected (non-fast-forward)`

The remote branch contains commits that your local branch does not have. Fetch and inspect before integrating:

```bash
git fetch origin
git log --oneline --graph --decorate --all
```

If appropriate for your workflow:

```bash
git pull --rebase
```

Resolve conflicts if needed, then push again. Do not force-push to a shared branch to bypass this error.

### Authentication failed

- Confirm that you are using the correct GitHub account.
- Confirm that you have permission to access the repository.
- Follow GitHub's current authentication guidance for HTTPS credentials or SSH keys.
- Do not put passwords or tokens directly into a remote URL or commit them to files.

GitHub does not accept an account password as Git HTTPS authentication. Use an approved credential manager, a personal access token where required, or SSH authentication.

### Merge conflict

```bash
git status
```

Open the listed files, resolve the conflict markers, test the result and stage the resolved files. Complete the merge or abort it if necessary.

### Accidentally committed a secret

1. Revoke or rotate the exposed secret immediately.
2. Remove it from the current files and add an appropriate ignore rule.
3. Understand that a normal follow-up commit does not erase the secret from history.
4. Follow GitHub's sensitive-data removal process and coordinate with collaborators if history rewriting is required.

---

## 27. Best practices

### Repository habits

- Use meaningful repository names and descriptions.
- Keep a useful README.
- Keep the repository focused and organized.
- Add a `.gitignore` before adding local or generated files.
- Do not commit credentials, personal data or confidential datasets.
- Include instructions for reproducing analytical results.

### Commit habits

- Commit small, logical units of work.
- Use clear, action-oriented commit messages.
- Inspect `git status` before staging.
- Inspect `git diff` and `git diff --staged` before committing.
- Avoid mixing unrelated changes in one commit.

### Branch habits

- Keep `main` stable.
- Use short-lived feature or fix branches.
- Pull frequently when collaborating.
- Use pull requests for review.
- Delete branches after merging when no longer needed.

### Safety habits

- Prefer `git revert` for undoing shared commits.
- Be cautious with `git reset --hard`, force-push and history rewriting.
- Do not amend commits already shared unless coordinated.
- Never treat Git as a backup for confidential or irreplaceable source data.
- Review repository visibility before publishing.

---

## 28. Command cheat sheet

### Setup

```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --list
git config --global init.defaultBranch main
```

### Start and inspect

```bash
git init
git clone <url>
git status
git status --short
git branch --show-current
```

### Stage and commit

```bash
git add <file>
git add -A
git restore --staged <file>
git diff
git diff --staged
git commit -m "message"
git commit --amend
```

### History

```bash
git log
git log --oneline
git log --oneline --graph --decorate --all
git show <commit>
git diff <commit1> <commit2>
git blame <file>
git reflog
```

### Branch and merge

```bash
git branch
git switch -c <branch>
git switch <branch>
git merge <branch>
git merge --abort
git branch -d <branch>
git push origin --delete <branch>
```

### Remote and synchronization

```bash
git remote -v
git remote add origin <url>
git remote set-url origin <url>
git fetch origin
git pull
git push
git push -u origin <branch>
```

### Undo

```bash
git restore <file>
git restore --staged <file>
git revert <commit>
git revert --abort
git reset --soft HEAD~1
git reset --mixed HEAD~1
git reset --hard HEAD~1
```

### Stash

```bash
git stash
git stash -u
git stash push -m "WIP message"
git stash list
git stash show -p
git stash apply
git stash pop
git stash drop stash@{0}
```

### Ignore, move and remove

```bash
git check-ignore -v <file>
git rm <file>
git rm --cached <file>
git rm -r <folder>
git mv <old-name> <new-name>
```

### Tags and advanced history

```bash
git tag
git tag -a v1.0 -m "Release v1.0"
git show v1.0
git push origin v1.0
git push --tags
git rebase <branch>
git rebase --continue
git rebase --abort
git cherry-pick <commit>
```

---

## 29. Hands-on exercises

Complete these exercises in a practice repository. Avoid using private or company data.

### Exercise 1: Create a repository

- [ ] Create a folder named `git-learning`.
- [ ] Initialize Git.
- [ ] Create `README.md`.
- [ ] Stage and commit it.
- [ ] View the commit using `git log --oneline`.

### Exercise 2: Understand staging

- [ ] Create `notes.md` and `analysis.sql`.
- [ ] Stage only `notes.md`.
- [ ] Run `git status`.
- [ ] Commit `notes.md`.
- [ ] Stage and commit `analysis.sql` separately.

### Exercise 3: Inspect changes

- [ ] Edit `analysis.sql`.
- [ ] Run `git diff`.
- [ ] Stage the file.
- [ ] Run `git diff --staged`.
- [ ] Commit the change.

### Exercise 4: Create and merge a branch

- [ ] Create a branch named `feature-kpi`.
- [ ] Add a KPI definition to a Markdown file.
- [ ] Commit the change.
- [ ] Switch to `main`.
- [ ] Merge `feature-kpi`.
- [ ] Inspect the graph with `git log --oneline --graph --all`.

### Exercise 5: Practice a conflict

- [ ] Create a branch.
- [ ] Change the same line in a file on both branches.
- [ ] Commit both changes separately.
- [ ] Merge one branch into the other.
- [ ] Resolve the conflict manually.
- [ ] Stage and complete the merge.

### Exercise 6: Connect to GitHub

- [ ] Create an empty GitHub repository.
- [ ] Add it as `origin`.
- [ ] Push your `main` branch.
- [ ] Clone the repository into another folder.
- [ ] Make a change in the clone, commit and push it.
- [ ] Fetch or pull the change into your original local copy.

### Exercise 7: Use `.gitignore`

- [ ] Create a `.env` file containing fake sample values only.
- [ ] Add `.env` to `.gitignore`.
- [ ] Confirm it is ignored with `git status`.
- [ ] Create `.env.example` with placeholder variable names, not real secrets.
- [ ] Commit the ignore file and example template.

### Exercise 8: Recover safely

- [ ] Make and commit a small change.
- [ ] Make a second change.
- [ ] Use `git restore` only on a disposable test file to understand discarded edits.
- [ ] Create a separate commit and use `git revert` to reverse it.
- [ ] Inspect the history to see the new revert commit.

---

## 30. Knowledge check

Try answering before looking at the answers.

1. What is the difference between Git and GitHub?
2. What does `git init` create?
3. What is the purpose of the staging area?
4. Does `git commit` upload changes to GitHub?
5. What is the difference between `git fetch` and `git pull`?
6. Why would you create a feature branch?
7. What is a merge conflict?
8. Which command is generally safer for undoing a commit already shared with a team: `git reset` or `git revert`?
9. Does `.gitignore` automatically stop tracking a file that was already committed?
10. Why should an analyst avoid committing raw customer data or API keys?

### Answers

1. Git is version control software; GitHub hosts Git repositories and provides collaboration tools.
2. A hidden `.git` directory that stores repository metadata and history.
3. It lets you choose which changes go into the next commit.
4. No. `git push` sends committed changes to a remote.
5. Fetch downloads remote updates without integrating them; pull downloads and integrates them.
6. To isolate work and keep the main branch stable.
7. A situation where Git cannot automatically reconcile competing changes.
8. `git revert`, because it creates a new commit that reverses the earlier change.
9. No. Use `git rm --cached <file>` to stop tracking it while keeping the local file.
10. They may expose private information, violate policy or create security risks.

---

## 31. Learning roadmap and references

### Suggested learning sequence

| Stage | Focus | Practical outcome |
|---|---|---|
| 1 | Install and configure Git | Git works in your terminal |
| 2 | Init, status, add, commit | Create a local repository |
| 3 | Diff and log | Inspect changes and history |
| 4 | Branch and merge | Work independently and combine changes |
| 5 | Remote, fetch, pull, push | Synchronize with GitHub |
| 6 | Pull requests and forks | Collaborate on projects |
| 7 | Restore, revert, reset, stash | Recover from mistakes |
| 8 | Tags, rebase and cherry-pick | Manage more complex histories |
| 9 | Apply Git to analytics | Publish a clean, reproducible portfolio project |

### Official learning resources

- [Git official website](https://git-scm.com/)
- [Pro Git book (free)](https://git-scm.com/book/en/v2)
- [Git reference](https://git-scm.com/docs)
- [GitHub Docs](https://docs.github.com/)
- [GitHub Skills](https://skills.github.com/)
- [GitHub flow guide](https://docs.github.com/en/get-started/using-github/github-flow)

---

## Final checklist

Before calling your Git and GitHub fundamentals complete, make sure you can do the following without copying every command:

- [ ] Explain version control, Git and GitHub.
- [ ] Initialize and clone repositories.
- [ ] Configure your Git identity.
- [ ] Stage selected changes and make meaningful commits.
- [ ] Read diffs and commit history.
- [ ] Create, switch, merge and delete branches.
- [ ] Resolve a basic merge conflict.
- [ ] Add a remote and push, fetch and pull.
- [ ] Open and respond to a pull request.
- [ ] Use `.gitignore` and protect sensitive data.
- [ ] Choose a safe undo command for the situation.
- [ ] Organize an analytics project so another person can understand it.

**The most important habit:** before committing, run `git status` and review `git diff --staged`. A few seconds of review can prevent accidental commits of unrelated changes or sensitive files.
