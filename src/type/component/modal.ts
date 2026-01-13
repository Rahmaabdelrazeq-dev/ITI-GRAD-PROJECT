export interface ModalProps {
  id: number|string;
  title: string;
  deleteFn: (id: number|string) => void;
}
