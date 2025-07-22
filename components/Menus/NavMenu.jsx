import React from 'react';
import { Drawer } from "antd";

const NavMenu = ({handleClick}) => {
    return (
        <Drawer onClick={handleClick}></Drawer>
    );
}

export default NavMenu;
