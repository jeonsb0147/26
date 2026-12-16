import data from "../data";
import Menu from "./Menu";

function Coffee() {
  const result = data.filter((item) => {
    return item.category == "커피";
  });

  return (
    <>
      <h2>커피 메뉴</h2>

      {result.map((item) => {
        return <Menu key={item.id} item={item} />;
      })}
    </>
  );
}

export default Coffee;
