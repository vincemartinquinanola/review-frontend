<script setup lang="ts">
// This page is a style-guide / reference only. Delete it once you've
// wired up your real pages (Students, Books, Rentals, etc via the router).

const sampleRows = [
  { name: "Ada Lovelace", email: "ada@school.edu", level: "SENIOR", status: "ACTIVE" },
  { name: "Grace Hopper", email: "grace@school.edu", level: "JUNIOR", status: "INACTIVE" },
]

const sampleCards = [
  { title: "Spring Boot Deep Dive", subtitle: "R. Fielding", status: "AVAILABLE", copies: 5 },
  { title: "Vue 3 Essentials", subtitle: "E. You", status: "AVAILABLE", copies: 1 },
]
</script>

<template>
  <div class="max-w-5xl mx-auto p-8 space-y-10">
    <header>
      <h1 class="text-2xl font-bold text-ink">Style Guide (reference only)</h1>
      <p class="text-ink-muted mt-1">
        Delete this page once you've built your real views. It demonstrates the
        <code class="text-primary">.table</code> and <code class="text-primary">.card</code> classes
        from <code>src/assets/base.css</code>, plus the shared color tokens.
      </p>
    </header>

    <!-- COLOR TOKENS -->
    <section>
      <h2 class="text-lg font-semibold text-ink mb-3">Color tokens</h2>
      <div class="grid grid-cols-3 sm:grid-cols-5 gap-3">
        <div
          v-for="c in [
            'primary',
            'secondary',
            'accent',
            'success',
            'danger',
            'warning',
            'ink',
            'ink-muted',
          ]"
          :key="c"
          class="rounded-card overflow-hidden border border-border"
        >
          <div :class="`bg-${c} h-14`"></div>
          <div class="text-xs text-center py-1 bg-surface">{{ c }}</div>
        </div>
      </div>
    </section>

    <!-- TABLE EXAMPLE -->
    <section>
      <h2 class="text-lg font-semibold text-ink mb-3">Table (list pages)</h2>
      <div class="table">
        <div class="row header">
          <div class="cell">Name</div>
          <div class="cell">Email</div>
          <div class="cell">Level</div>
          <div class="cell">Status</div>
        </div>
        <div class="row" v-for="s in sampleRows" :key="s.email">
          <div class="cell">{{ s.name }}</div>
          <div class="cell">{{ s.email }}</div>
          <div class="cell">{{ s.level }}</div>
          <div class="cell">
            <span class="badge" :class="s.status === 'ACTIVE' ? 'badge-success' : 'badge-neutral'">
              {{ s.status }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- CARD GRID EXAMPLE -->
    <section>
      <h2 class="text-lg font-semibold text-ink mb-3">Card grid (selection UIs)</h2>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div class="card" v-for="c in sampleCards" :key="c.title">
          <img src="/images/default_book.jpg" :alt="c.title" />
          <div class="item">
            <span class="label">Title</span>
            <span class="value">{{ c.title }}</span>
          </div>
          <div class="item">
            <span class="label">Author</span>
            <span class="value">{{ c.subtitle }}</span>
          </div>
          <div class="item">
            <span class="label">Available</span>
            <span class="value">{{ c.copies }}</span>
          </div>
          <div class="item">
            <span class="label">Status</span>
            <span class="badge badge-success">{{ c.status }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
