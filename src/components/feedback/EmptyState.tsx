import Card from '../molecules/Card/Card'

export default function EmptyState({ message }: { message: string }) {
  return <Card role="status" variant="flat">{message}</Card>
}
