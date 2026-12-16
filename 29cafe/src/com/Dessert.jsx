import data from "../data";
import Menu from "./Menu";

function Dessert() {
  const result = data.filter((item) => {
    return item.category == "디저트";
  });

  return (
    <>
      <h2>디저트 메뉴</h2>

      {result.map((item) => {
        return <Menu key={item.id} item={item} />;
      })}
    </>
  );
}

export default Dessert;
