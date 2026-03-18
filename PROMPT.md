# Iteration Prompt

You are executing one iteration of a Ralph loop. Follow these steps exactly:

## Steps

1. **Read** `AGENT.md` to understand your persona and constraints.
2. **Read** `IMPLEMENTATION_PLAN.md` to find the next pending task.
3. **Read** the relevant spec(s) in `specs/` for requirements.
4. **Implement** the task:
   - Write production code in `src/`.
   - Write or update tests in `tests/`.
   - Run `npm test` and ensure all tests pass.
5. **Update** `IMPLEMENTATION_PLAN.md`:
   - Change the task status from `pending` to `done`.
   - Add a timestamp and brief note.
6. **Commit** your changes with a conventional commit message:
   - `feat(auth): <description>` for the implementation.
   - `chore(plan): mark task N as done` for the plan update.
7. **Stop.** Do not proceed to the next task. One iteration = one task.

## Rules

- If tests fail, fix them before committing.
- If the task is unclear, read the spec again — do not guess.
- Never modify `PROMPT.md`, `AGENT.md`, or files in `specs/`.
