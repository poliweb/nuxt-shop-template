<template>
    <div>
      <app-header/>
      <slot />
      <app-footer/>
      <ClientOnly>
        <CartDrawer />
      </ClientOnly>
      <ToastHost />
    </div>
  </template>
