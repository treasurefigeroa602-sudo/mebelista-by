---
name: Дизайн-система kitchen-landing
description: CSS переменные, цвета, шрифты, типография
type: project
---

## Цвета (CSS переменные)
```css
--primary: #1C1917        /* тёмно-коричневый */
--primary-dark: #0c0a09
--accent: #CA8A04         /* золото */
--accent-warm: #C67B5C    /* коричнево-оранжевый */
--text-dark: #1C1917
--text-body: #44403C
--text-light: #78716C
--text-muted: #A8A29E
--bg-white: #FAFAF9
--bg-light: #F5F0E8       /* бежевый фон */
--bg-warm: #FAF8F3
--border: #E7E0D5
--border-light: #F0EBE3
```

## Градиенты
```css
--gradient: linear-gradient(135deg, #1C1917 0%, #292524 100%)
--gradient-gold: linear-gradient(135deg, #CA8A04 0%, #A16207 100%)
--gradient-warm: linear-gradient(135deg, #CA8A04 0%, #D4A847 100%)
```

## Шрифты
- Заголовки: **Playfair Display** (с засечками)
- Текст: **Inter** (sans-serif)

## Типография (responsive с clamp)
```css
--text-h1: clamp(2.5rem, 5.5vw, 4rem)
--text-h2: clamp(1.875rem, 3.5vw, 2.75rem)
--text-h3: clamp(1.125rem, 2vw, 1.375rem)
--text-body-size: clamp(0.9375rem, 1.5vw, 1.0625rem)
```

## Отступы и размеры
```css
--section-y: clamp(4rem, 8vw, 6rem)
--container-max: 1200px
--radius-sm: 8px
--radius: 12px
--radius-lg: 16px
--radius-xl: 20px
--radius-full: 100px
```

## Анимации
```css
--ease: cubic-bezier(0.4, 0, 0.2, 1)
--duration: 0.3s
```

## Кнопки (классы)
- `.btn-primary` — основная (тёмная)
- `.btn-ghost` — прозрачная
- `.btn-outline-dark` — обводка тёмная
- `.btn-accent` — золотая акцентная
