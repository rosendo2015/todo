import { NavLink } from "react-router";
import Text from "../components/text";

export default function Footer() {
    return (
        <footer className="flex items-center justify-center gap-3 my-5 md:my-10">
            <NavLink to="/">
                <Text variant="body-sm-bold">Tarefas</Text>
            </NavLink>
            <NavLink to="/components">
                <Text variant="body-sm-bold">Componentes</Text>
            </NavLink>
        </footer>
    )
}