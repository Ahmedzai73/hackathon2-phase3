import { NextResponse } from 'next/server';

const todos: string[] = [];

export async function POST(request: Request) {
  const { message } = await request.json();

  // Simple AI simulation
  const lowerMsg = message.toLowerCase();

  if (lowerMsg.includes('add') || lowerMsg.includes('create')) {
    const task = message.replace(/add|create|task|todo|a/gi, '').trim();
    todos.push(task);
    return NextResponse.json({
      message: `✅ Added task: "${task}". You now have ${todos.length} task(s).`
    });
  }

  if (lowerMsg.includes('list') || lowerMsg.includes('show')) {
    if (todos.length === 0) {
      return NextResponse.json({ message: '📝 You have no tasks yet!' });
    }
    return NextResponse.json({
      message: `📋 Your tasks:\n${todos.map((t, i) => `${i + 1}. ${t}`).join('\n')}`
    });
  }

  if (lowerMsg.includes('clear') || lowerMsg.includes('delete all')) {
    const count = todos.length;
    todos.length = 0;
    return NextResponse.json({ message: `🗑️ Cleared ${count} task(s).` });
  }

  return NextResponse.json({
    message: 'I can help you:\n• Add tasks: "add buy groceries"\n• List tasks: "show my tasks"\n• Clear all: "clear tasks"'
  });
}
