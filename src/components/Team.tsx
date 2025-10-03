import { useParams } from "react-router-dom";

export default function Team() {
  const { teamId } = useParams();

  return (
    <div>
      <h3>Chi tiết Team {teamId}</h3>
      <p>Thông tin chi tiết của team {teamId} sẽ hiển thị ở đây.</p>
    </div>
  );
}
