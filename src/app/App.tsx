import { Route, Routes } from "react-router";
import { routers } from "@app/router/routers.tsx";

const App = () => {
  return (
      <section className={'container'}>
          <Routes>
              {routers.map(route => (
                  <Route
                      path={route.path}
                      element={route.element}
                      key={route.path}
                  />
              ))}
          </Routes>
      </section>
  )
}

export default App
