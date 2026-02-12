import { motion } from 'framer-motion';
import { EditorLayout } from '@/components/editor/EditorLayout';

export default async function EditorPage(props: {
  params: Promise<Record<string, never>>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await props.params;
  await props.searchParams;

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <EditorLayout />
    </motion.section>
  );
}
