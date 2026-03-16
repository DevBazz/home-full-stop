import CurvedLoop from "./CurvedLoop";

export default function DocumentsMarquee() {
  return (
    <section style={{ background: "var(--black)", overflow: "hidden" }}>
      <CurvedLoop
        marqueeText="ZOOPLA · ONTHEMARKET · THE PROPERTY OMBUDSMAN · MYDEPOSITS · CLIENT MONEY PROTECT · "
        speed={1.2}
        curveAmount={280}
        direction="left"
        interactive={true}
      />
    </section>
  );
}
