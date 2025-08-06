'use client';

import { useQuery } from '@tanstack/react-query';
import { orpc } from '@/utils/orpc-openapi';

export default function PlanetsPage() {
  const { data } = useQuery(orpc.planet.list.queryOptions({ input: {} }));
  return <div>{JSON.stringify(data)}</div>;
}
