function Rich({ text }) {
  return text.split('`').map((part, i) =>
    i % 2 === 1 ? <code key={i}>{part}</code> : part
  );
}

export default Rich;