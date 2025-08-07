import { oc } from '@orpc/contract';
import { z } from 'zod/v4';

export const TodoSchema = z.object({
  id: z.number().int().min(1),
  text: z.string(),
  completed: z.boolean(),
});

export type Todo = z.infer<typeof TodoSchema>;

export const listTodoContract = oc
  .route({
    method: 'GET',
    path: '/todos',
  })
  .output(z.array(TodoSchema));

export const findTodoContract = oc
  .route({
    method: 'GET',
    path: '/todos/{id}',
  })
  .input(z.object({ id: z.string().transform((val) => Number(val)) }))
  .output(TodoSchema);

export const createTodoContract = oc
  .route({
    method: 'POST',
    path: '/todos',
  })
  .input(z.object({ text: z.string() }))
  .output(TodoSchema);

export const toggleTodoContract = oc
  .route({
    method: 'PUT',
    path: '/todos/{id}/toggle',
  })
  .input(
    z.object({
      id: z.string().transform((val) => Number(val)),
      completed: z.boolean(),
    })
  )
  .output(z.object({ success: z.boolean() }));

export const deleteTodoContract = oc
  .route({
    method: 'DELETE',
    path: '/todos/{id}',
  })
  .input(z.object({ id: z.string().transform((val) => Number(val)) }))
  .output(z.object({ success: z.boolean() }));
