import { useRef } from "react";

export default function ScrollIntroView() {
  const firstCat = useRef(null);
  const secondCat = useRef(null);
  const thirdCat = useRef(null);

  const scrollTo = (ref) => {
    ref.current.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <ul>
      <button onClick={() => scrollTo(firstCat)}>Scroll to first cat</button>
      <button onClick={() => scrollTo(secondCat)}>Scroll to second cat</button>
      <button onClick={() => scrollTo(thirdCat)}>Scroll to third cat</button>

      <li ref={firstCat}>
        <img src="https://placecats.com/neo/300/200?fit=contain" />
      </li>

      <li ref={secondCat}>
        <img src="https://placecats.com/300/200" />
      </li>

      <li ref={thirdCat}>
        <img src="https://placecats.com/g/300/200" />
      </li>
    </ul>
  );
}