import "./App.css";
import { Breadcrumbs, Link } from "./components";

const BREADCRUMBS_DATA = [
    { id: 1, link: "/", menu: "Home" },
    { id: 2, link: "/material_ui", menu: "Material-UI" }, // исправил опечатку
    { id: 3, link: "/core", menu: "Core" },
    { id: 4, link: "/breadcrumbs", menu: "Breadcrumbs" },
    { id: 5, link: "/instructions", menu: "Instructions" },
];

function App() {
    const currentPath = window.location.href;

    return (
        <div className="app">
            <div className="app-header">
                <h3>Текущий Url:</h3>
                <p>{currentPath}</p>
            </div>

            <Breadcrumbs separator=">">
                {BREADCRUMBS_DATA.map(({ menu, link }, idx) => (
                    <Link key={idx} link={link}>
                        {menu}
                    </Link>
                ))}
            </Breadcrumbs>
            <Breadcrumbs separator="-">
                {BREADCRUMBS_DATA.map(({ id, link, menu }) => (
                    <Link key={id} link={link}>
                        {menu}
                    </Link>
                ))}
            </Breadcrumbs>
            <Breadcrumbs separator="/">
                {BREADCRUMBS_DATA.map(({ id, link, menu }) => (
                    <Link key={id} link={link}>
                        {menu}
                    </Link>
                ))}
            </Breadcrumbs>
        </div>
    );
}

export default App;
