function Header() {

  return (
    <>
    <section className="header flex items-center justify-between">
      <h2 className="header_title text-green-500">SVIATOSLAV</h2>
      <ul className="header_list hidden md:flex gap-8 ">
        <li className="header_item">
          <p className="header_text">SKILLS</p>
        </li>
        <li className="header_item">
          <p className="header_text">PORTFOLIO</p>
        </li>
        <li className="header_item">
          <p className="header_text">CONTACTS</p>
        </li>
      </ul>
      <button type="button" className="header_button block md:hidden">svg</button>
    </section>
    </>
  )
}

export default Header