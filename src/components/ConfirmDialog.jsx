import { AlertCircle } from 'lucide-react'
import Modal from './Modal'

export default function ConfirmDialog({ open, onClose, onConfirm, title, description }) {
  return (
    <Modal open={open} onClose={onClose} title="" maxWidth="max-w-sm">
      <div className="flex flex-col items-center text-center gap-3 -mt-2">
        <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center">
          <AlertCircle size={22} />
        </div>
        <h3 className="font-display font-semibold text-lg text-ink-900 dark:text-paper-50">{title}</h3>
        <p className="text-sm text-ink-500">{description}</p>
        <div className="flex gap-3 w-full mt-2">
          <button className="btn-secondary flex-1 justify-center" onClick={onClose}>Cancel</button>
          <button className="btn-danger flex-1 justify-center" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </Modal>
  )
}
