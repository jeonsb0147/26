function Menu({ item }) {
  //   console.log(item);
  return (
    <>
      <div className="me2">
        <div className="mp">
          <img src={item.img} alt={item.name} />
          <p>{item.name}</p>
        </div>
        <p>{item.price}원</p>
      </div>
    </>
  );
}

export default Menu;
