import NoteDetailsPage from "../../../notes/[id]/page";

import NoteModal from "./NoteModal.client";

interface NoteModalPageProps {
  params: Promise<{ id: string }>;
}

export default function NoteModalPage({ params }: NoteModalPageProps) {
  return (
    <NoteModal>
      <NoteDetailsPage params={params} />
    </NoteModal>
  );
}