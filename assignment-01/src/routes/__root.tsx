import {createRootRoute, Link, Outlet} from "@tanstack/react-router";

export const Route = createRootRoute(
    {
        component: () => (
            <div className="min-h-screen bg-gray-900 text-gray-50">
                 <header className="flex justify-between p-4 bg-slate-800">
                <h1 className="text-5xl">Tanstack - file base routing.</h1>
                <nav>
                    <Link to="/" className="[&.active]:font-bold">Home</Link>
                    <Link to="/about" className="[&.active]:font-bold">About</Link>
                </nav>
            </header>
            <main className="p-4">
                <Outlet/>
            </main>

            </div>
           
        )
    }
)