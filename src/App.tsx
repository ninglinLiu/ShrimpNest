import AppShell from './components/layout/AppShell';
import AgentGrid from './components/cards/AgentGrid';
import ChatFlow from './components/chat/ChatFlow';
import RightPanel from './components/panels/RightPanel';

export default function App() {
  return (
    <AppShell
      left={<AgentGrid />}
      center={<ChatFlow />}
      right={<RightPanel />}
    />
  );
}
