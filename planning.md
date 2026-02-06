## simple task manager

### requirements & deliverables

- vision: create a simple task manager applciation which allows user to create, update, read and delete tasks

- what we are **not doing**:
    - no backend/DB attached it is going to be completely frontend application

- milestones:
    - milestone 1: implement CRUD

### architecture

- tech stack:
    - frontend: HTML, CSS, JS

- application architecure:
    - single page application where CRUD happens

### task decomposition

- define task schema: done
    - `id, name, description`
- implement CRUD functoinalities: done
    - c: done, r: done, u: done, d: done
- design frontend UI
- connect both

### todo

- make each task proper:
    - align delete icon
    - and content

### rough

- task class composition
    - div
    - text-fields
    - delete icon

## learnings

- function should only do 1 job
- function should only take data it needs no need to send additional data
- similar level functions should have similar outputs
- for js use jsDoc to document functions
- testing is done using jest
- learn figma basics requried for frontend developer
- learn to select good colors and use them

- a modal (often called a modal window or dialog) is a graphical control element that sits on top of the main application interface.
    - When a modal appears, it creates a "mode" where the user must interact with the modal before they can return to the main content. This is usually achieved by darkening the background—often called an overlay or backdrop—to visually signal that the rest of the page is temporarily disabled

- if update and create functions are similar create one function called **upsert**
