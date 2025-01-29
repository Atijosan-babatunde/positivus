import { Link as ScrollLink } from "react-scroll";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { button } from "../../../shared/button/button";
import logo from "../../../assets/svg/logo.svg";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { Modal, ModalBody } from "reactstrap";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(true);
  const [modal, setModal] = useState(false);
  const navigate = useNavigate();

  const toggle = () => {
    setModal(!modal);
    setShowMenu(!showMenu);
  };

  const sign = async () => {
    navigate("/");
  };

  return (
    <nav className="top-0 flex h-[70px] w-full items-center justify-around text-center font-br-medium">
      <div className="mt-10 flex w-full items-center justify-between px-3 lg:w-[80%]">
        <header>
          <img src={logo} alt="" />
        </header>
        <div className="hidden items-center gap-12 lg:flex">
          <ScrollLink
            className="cursor-pointer font-br-medium text-text"
            to="about-us"
            smooth={true}
            duration={500}
          >
            About Us
          </ScrollLink>
          <ScrollLink
            className="cursor-pointer font-br-medium text-text"
            to="services"
            smooth={true}
            duration={500}
          >
            Services
          </ScrollLink>
          <ScrollLink
            className="cursor-pointer font-br-medium text-text"
            to="use-cases"
            smooth={true}
            duration={500}
          >
            Use Cases
          </ScrollLink>
          <ScrollLink
            className="cursor-pointer font-br-medium text-text"
            to="pricing"
            smooth={true}
            duration={500}
          >
            Pricing
          </ScrollLink>
          <ScrollLink
            className="cursor-pointer font-br-medium text-text"
            to="blog"
            smooth={true}
            duration={500}
          >
            Blog
          </ScrollLink>
          <div>
            <button.PrimaryButton className="text-text">
              Request a quote
            </button.PrimaryButton>
          </div>
        </div>
        <div className="block lg:hidden">
          <AiOutlineMenu
            onClick={toggle}
            size={30}
            className="cursor-pointer text-text"
          />
        </div>
      </div>
      <Modal
        className="block lg:hidden"
        isOpen={modal}
        toggle={toggle}
        fullscreen
      >
        <ModalBody className="flex h-screen w-screen flex-col items-center justify-center bg-purpleblack p-7 text-center">
          <div className="absolute right-8 top-12">
            <AiOutlineClose
              onClick={toggle}
              className="cursor-pointer text-text"
              size={40}
            />
          </div>
          <motion.div
            initial={{ y: -100 }}
            className="mt-8 flex flex-col gap-8"
            animate={{ y: 0 }}
            transition={{ delay: 0.2, type: "spring", duration: 7 }}
          >
            <ScrollLink
              className="cursor-pointer font-br-medium text-xl text-text"
              to="about-us"
              smooth={true}
              duration={500}
              onClick={toggle}
            >
              About Us
            </ScrollLink>
            <ScrollLink
              className="cursor-pointer font-br-medium text-xl text-text"
              to="services"
              smooth={true}
              duration={500}
              onClick={toggle}
            >
              Services
            </ScrollLink>
            <ScrollLink
              className="cursor-pointer font-br-medium text-xl text-text"
              to="use-cases"
              smooth={true}
              duration={500}
              onClick={toggle}
            >
              Use Cases
            </ScrollLink>
            <Link to="/" className="text-xl text-text">
              Login
            </Link>

            <button.PrimaryButton className="text-text" onClick={sign}>
              Request a quote
            </button.PrimaryButton>
          </motion.div>
        </ModalBody>
      </Modal>
    </nav>
  );
};

export default Navbar;
