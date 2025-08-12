import type { FC } from "react";
import { useParams } from "react-router-dom";
const Detail: FC = () => {
 const {id} = useParams ()
  return <div>detail</div>;
};

export default Detail;
