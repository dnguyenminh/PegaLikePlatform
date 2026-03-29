# Module Structure Guide

Hướng dẫn cấu trúc chuẩn cho mỗi `pega-*` module.

## Java module structure

```
pega-<module>/
  src/
    main/
      java/vn/com/fecredit/bpm/<module>/
        domain/          ← Entities, Value Objects, Aggregates
        service/         ← Business logic, use cases
        repository/      ← Spring Data JPA repositories
        api/             ← REST controllers (@RestController)
        ui/              ← UIModule Spring bean
          <Module>UIModule.java
        config/          ← Spring @Configuration classes
      resources/
        static/modules/<moduleId>/   ← Frontend build output (auto-generated)
        META-INF/
          ui-module.json             ← Module UI descriptor
    test/
      java/vn/com/fecredit/bpm/<module>/
        ...              ← Tests dùng @MockitoBean (không dùng @MockBean)
  frontend/              ← Vite library mode
    src/
      index.js           ← Entry point: export default, routes, navItems
      <Module>App.jsx    ← Root component
      routes.jsx         ← Route definitions + navItems export
      pages/             ← Page components
      api/               ← API client calls
    vite.config.js       ← Library mode config
    package.json
  build.gradle           ← apply from: rootProject.file('gradle/frontend.gradle')
```

## UIModule bean (bắt buộc nếu module có UI)

```java
package vn.com.fecredit.bpm.<module>.ui;

@Component
@BpmUIModule
public class <Module>UIModule implements UIModule {
    @Override public String moduleId()    { return "<moduleId>"; }
    @Override public String displayName() { return "<Display Name>"; }
    @Override public String icon()        { return "<emoji>"; }
    @Override public int order()          { return <số thứ tự>; }

    @Override
    public List<NavItem> navItems() {
        return List.of(new NavItem("<Label>", "/<path>", "<icon>"));
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(new RouteDefinition("/<path>/*", "<Module>App"));
    }
}
```

## Module order chuẩn

| Module | moduleId | order |
|--------|----------|-------|
| pega-case | case | 1 |
| pega-workflow | workflow | 2 |
| pega-decision | decision | 3 |
| pega-data | data | 4 |
| pega-integration | integration | 5 |
| pega-sla | sla | 6 |
| pega-security | security | 7 |
| pega-reporting | reporting | 8 |
| pega-notification | notification | 9 |
| pega-ui | ui | 10 |
| pega-agentic | agentic | 11 |
| pega-devops | devops | 12 |

## frontend/src/index.js (bắt buộc)

```js
export { default } from './<Module>App.jsx'
export { routes, navItems } from './routes.jsx'
```

## frontend/src/routes.jsx (pattern chuẩn)

```jsx
import { lazy } from 'react'

const ListPage   = lazy(() => import('./pages/<Module>ListPage.jsx'))
const DetailPage = lazy(() => import('./pages/<Module>DetailPage.jsx'))

export const routes = [
  { path: '/',    element: <ListPage /> },
  { path: '/:id', element: <DetailPage /> },
]

export const navItems = [
  { label: '<Label>', path: '/<moduleId>', icon: '<emoji>' },
]
```

## build.gradle (module có frontend)

```groovy
// Thêm dòng này để tự động có installFrontend, buildFrontend, copyFrontendToResources
apply from: rootProject.file('gradle/frontend.gradle')
```

## ui-module.json

```json
{
  "moduleId": "<moduleId>",
  "displayName": "<Display Name>",
  "icon": "<emoji>",
  "order": <số>,
  "assetPath": "/ui/modules/<moduleId>/",
  "entryPoint": "<moduleId>-module.js",
  "navItems": [
    { "label": "<Label>", "path": "/<path>", "icon": "<emoji>" }
  ],
  "routes": [
    { "path": "/<path>/*", "component": "<Module>App" }
  ]
}
```
