import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function TickItem({ children }) {
  return (
    <div className="grid grid-cols-[50px_1fr] gap-4">
      <div className="text-green-500 text-3xl flex items-center justify-center">
        <FontAwesomeIcon icon={faCheckCircle} />
      </div>
      <div>{children}</div>
    </div>
  );
}
