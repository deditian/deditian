(() => {
  const EMAIL = 'halo@raka-pratama.dev';

  const PROJECTS = [
    {
      id: 'sakunusa',
      title: 'SakuNusa',
      subtitle: 'Dompet Digital & Manajemen Anggaran',
      category: 'fintech',
      categoryLabel: 'FinTech',
      year: '2025',
      image: 'assets/sakunusa.jpg',
      alt: 'Mockup aplikasi Android SakuNusa menampilkan ringkasan saldo dan anggaran',
      stat: '1,2M+ unduhan',
      summary:
        'Aplikasi keuangan pribadi dan dompet digital dengan pemantauan anggaran real-time, keamanan biometrik, dan performa startup sub-600ms.',
      challenge:
        'Pengguna mengeluhkan lag saat membuka grafik pengeluaran bulanan dan proses login berulang di perangkat Android kelas menengah ke bawah.',
      solution:
        'Merancang ulang layar utama menggunakan Jetpack Compose dengan lazy state hoisting, mengoptimalkan query Room dengan indeks terarah, menambahkan autentikasi BiometricPrompt, serta mengaktifkan Baseline Profiles.',
      metrics: [
        { label: 'Unduhan Aktif', value: '1,2M+' },
        { label: 'Rating Play Store', value: '4,8 / 5,0' },
        { label: 'Startup Improvement', value: '−38%' }
      ],
      tags: ['Kotlin', 'Jetpack Compose', 'Room', 'Hilt', 'Biometric API']
    },
    {
      id: 'larikini',
      title: 'LariKini',
      subtitle: 'Pelacak Lari & Analitik Performa GPS',
      category: 'kesehatan',
      categoryLabel: 'Kesehatan',
      year: '2024',
      image: 'assets/larikini.jpg',
      alt: 'Mockup aplikasi Android LariKini menampilkan peta rute lari dan metrik pace',
      stat: '450K+ unduhan',
      summary:
        'Pelacak aktivitas lari luar ruang dengan akurasi GPS hemat baterai, integrasi Health Connect, dan dukungan notifikasi live melalui Foreground Service.',
      challenge:
        'Pelacakan lokasi di latar belakang sering terhenti oleh pembatasan daya OEM Android dan menguras baterai hingga 18% per jam lari.',
      solution:
        'Membangun Location Foreground Service dengan adaptive sampling berbasis kecepatan gerak, kalman filter sederhana untuk menghaluskan rute, serta sinkronisasi dua arah dengan Health Connect dan Wear OS Companion.',
      metrics: [
        { label: 'Pengguna Aktif', value: '450K+' },
        { label: 'Hemat Baterai', value: '−41%' },
        { label: 'Rating Play Store', value: '4,9 / 5,0' }
      ],
      tags: ['Kotlin', 'Compose', 'Foreground Service', 'Health Connect', 'Wear OS']
    },
    {
      id: 'catatkerja',
      title: 'CatatKerja',
      subtitle: 'Catatan & Tugas Offline-First',
      category: 'produktivitas',
      categoryLabel: 'Produktivitas',
      year: '2024',
      image: 'assets/catatkerja.jpg',
      alt: 'Mockup aplikasi Android CatatKerja menampilkan daftar tugas dan catatan harian',
      stat: '280K+ unduhan',
      summary:
        'Ruang kerja catatan harian dan daftar tugas yang cepat diakses tanpa internet, dengan resolusi konflik sinkronisasi otomatis saat kembali online.',
      challenge:
        'Tim remote di daerah dengan jaringan tidak stabil sering kehilangan perubahan catatan atau mengalami duplikasi tugas ketika berpindah perangkat.',
      solution:
        'Menerapkan pola offline-first dengan SQLDelight dan Kotlin Multiplatform untuk berbagi logika sinkronisasi. Perubahan disimpan lokal dengan queue timestamp dan diselesaikan menggunakan strategi CRDT sederhana via WorkManager.',
      metrics: [
        { label: 'Catatan Tersinkron', value: '14M+' },
        { label: 'Data Loss Rate', value: '0,01%' },
        { label: 'Shared Code KMP', value: '62%' }
      ],
      tags: ['Kotlin Multiplatform', 'SQLDelight', 'WorkManager', 'Material 3', 'Flow']
    },
    {
      id: 'composekit',
      title: 'ComposeKit ID',
      subtitle: 'Design System & Komponen UI Lokal',
      category: 'opensource',
      categoryLabel: 'Open Source',
      year: '2025',
      image: 'assets/composekit.jpg',
      alt: 'Ilustrasi 3D komponen antarmuka mobile untuk library ComposeKit ID',
      stat: '1,8K+ stars',
      summary:
        'Library open source Jetpack Compose berisi komponen input rupiah, verifikasi OTP, pemilih bank lokal, dan token Material 3 siap pakai.',
      challenge:
        'Banyak tim Android di Indonesia menulis ulang formatter mata uang Rupiah, komponen QRIS, dan validasi nomor telepon di setiap proyek baru.',
      solution:
        'Menerbitkan paket modular di Maven Central lengkap dengan Compose Preview, dukungan dark mode & dynamic color, screenshot test otomatis di GitHub Actions, serta dokumentasi berbahasa Indonesia.',
      metrics: [
        { label: 'GitHub Stars', value: '1.840+' },
        { label: 'Kontributor', value: '24' },
        { label: 'Test Coverage', value: '91%' }
      ],
      tags: ['Jetpack Compose', 'Material 3', 'Maven Central', 'Paparazzi', 'CI/CD']
    }
  ];

  const ARCH_LAYERS = {
    ui: {
      path: 'feature/wallet/WalletScreen.kt',
      note: 'Composable stateless memisahkan tampilan dari ViewModel sehingga mudah diuji dan cepat di-render di Preview.',
      code: `<span class="tok-cm">// Declarative UI yang hanya membaca state dan mengirim aksi</span>
<span class="tok-kw">@Composable</span>
<span class="tok-kw">fun</span> <span class="tok-fn">WalletScreen</span>(
    state: <span class="tok-type">WalletUiState</span>,
    onRefresh: () -> <span class="tok-type">Unit</span>,
    onOpenBudget: (<span class="tok-type">String</span>) -> <span class="tok-type">Unit</span>,
    modifier: <span class="tok-type">Modifier</span> = <span class="tok-type">Modifier</span>
) {
    <span class="tok-type">LazyColumn</span>(
        modifier = modifier.<span class="tok-fn">fillMaxSize</span>(),
        contentPadding = <span class="tok-type">PaddingValues</span>(<span class="tok-str">20.dp</span>)
    ) {
        <span class="tok-fn">item</span>(key = <span class="tok-str">"balance"</span>) {
            <span class="tok-fn">BalanceSummaryCard</span>(
                balance = state.formattedBalance,
                deltaLabel = state.monthlyDelta
            )
        }
        <span class="tok-fn">items</span>(
            items = state.transactions,
            key = { it.id }
        ) { tx ->
            <span class="tok-fn">TransactionRow</span>(tx = tx, onClick = { <span class="tok-fn">onOpenBudget</span>(tx.id) })
        }
    }
}`
    },
    viewmodel: {
      path: 'feature/wallet/WalletViewModel.kt',
      note: 'StateFlow menjaga satu sumber kebenaran UI dan bertahan aman saat perubahan konfigurasi layar.',
      code: `<span class="tok-kw">@HiltViewModel</span>
<span class="tok-kw">class</span> <span class="tok-type">WalletViewModel</span> <span class="tok-kw">@Inject constructor</span>(
    observeWallet: <span class="tok-type">ObserveWalletUseCase</span>,
    <span class="tok-kw">private val</span> syncWallet: <span class="tok-type">SyncWalletUseCase</span>
) : <span class="tok-type">ViewModel</span>() {

    <span class="tok-kw">val</span> uiState: <span class="tok-type">StateFlow</span>&lt;<span class="tok-type">WalletUiState</span>&gt; = <span class="tok-fn">observeWallet</span>()
        .<span class="tok-fn">map</span> { summary -> summary.<span class="tok-fn">toUiState</span>() }
        .<span class="tok-fn">stateIn</span>(
            scope = viewModelScope,
            started = <span class="tok-type">SharingStarted</span>.<span class="tok-fn">WhileSubscribed</span>(<span class="tok-str">5_000</span>),
            initialValue = <span class="tok-type">WalletUiState</span>.Loading
        )

    <span class="tok-kw">fun</span> <span class="tok-fn">refresh</span>() {
        viewModelScope.<span class="tok-fn">launch</span> {
            <span class="tok-fn">syncWallet</span>()
        }
    }
}`
    },
    usecase: {
      path: 'domain/wallet/ObserveWalletUseCase.kt',
      note: 'Lapisan domain bebas dependensi Android SDK sehingga unit test berjalan dalam hitungan milidetik di JVM.',
      code: `<span class="tok-cm">// Aturan bisnis murni: gabungkan saldo lokal &amp; batas anggaran</span>
<span class="tok-kw">class</span> <span class="tok-type">ObserveWalletUseCase</span> <span class="tok-kw">@Inject constructor</span>(
    <span class="tok-kw">private val</span> repository: <span class="tok-type">WalletRepository</span>
) {
    <span class="tok-kw">operator fun</span> <span class="tok-fn">invoke</span>(): <span class="tok-type">Flow</span>&lt;<span class="tok-type">WalletSummary</span>&gt; =
        <span class="tok-fn">combine</span>(
            repository.<span class="tok-fn">observeTransactions</span>(),
            repository.<span class="tok-fn">observeMonthlyBudget</span>()
        ) { transactions, budget ->
            <span class="tok-kw">val</span> spent = transactions.<span class="tok-fn">sumOf</span> { it.amountIdr }
            <span class="tok-type">WalletSummary</span>(
                balanceIdr = budget.limitIdr - spent,
                usageRatio = (spent.<span class="tok-fn">toFloat</span>() / budget.limitIdr)
                    .<span class="tok-fn">coerceIn</span>(<span class="tok-str">0f</span>, <span class="tok-str">1f</span>),
                recent = transactions.<span class="tok-fn">take</span>(<span class="tok-str">20</span>)
            )
        }
}`
    },
    repository: {
      path: 'data/wallet/OfflineFirstWalletRepository.kt',
      note: 'Database lokal Room menjadi single source of truth; pembaruan jaringan masuk ke cache terlebih dahulu.',
      code: `<span class="tok-kw">class</span> <span class="tok-type">OfflineFirstWalletRepository</span> <span class="tok-kw">@Inject constructor</span>(
    <span class="tok-kw">private val</span> dao: <span class="tok-type">TransactionDao</span>,
    <span class="tok-kw">private val</span> api: <span class="tok-type">WalletApiService</span>
) : <span class="tok-type">WalletRepository</span> {

    <span class="tok-kw">override fun</span> <span class="tok-fn">observeTransactions</span>(): <span class="tok-type">Flow</span>&lt;<span class="tok-type">List</span>&lt;<span class="tok-type">Transaction</span>&gt;&gt; =
        dao.<span class="tok-fn">observeAll</span>().<span class="tok-fn">map</span> { list -> list.<span class="tok-fn">map</span> { it.<span class="tok-fn">asDomain</span>() } }

    <span class="tok-kw">override suspend fun</span> <span class="tok-fn">sync</span>(): <span class="tok-type">Result</span>&lt;<span class="tok-type">Unit</span>&gt; = <span class="tok-fn">runCatching</span> {
        <span class="tok-kw">val</span> remote = api.<span class="tok-fn">fetchRecentTransactions</span>()
        dao.<span class="tok-fn">upsertAll</span>(remote.<span class="tok-fn">map</span> { it.<span class="tok-fn">asEntity</span>() })
    }
}`
    }
  };

  const RAW_CODE = {
    ui: `@Composable
fun WalletScreen(
    state: WalletUiState,
    onRefresh: () -> Unit,
    onOpenBudget: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    LazyColumn(
        modifier = modifier.fillMaxSize(),
        contentPadding = PaddingValues(20.dp)
    ) {
        item(key = "balance") {
            BalanceSummaryCard(
                balance = state.formattedBalance,
                deltaLabel = state.monthlyDelta
            )
        }
        items(items = state.transactions, key = { it.id }) { tx ->
            TransactionRow(tx = tx, onClick = { onOpenBudget(tx.id) })
        }
    }
}`,
    viewmodel: `@HiltViewModel
class WalletViewModel @Inject constructor(
    observeWallet: ObserveWalletUseCase,
    private val syncWallet: SyncWalletUseCase
) : ViewModel() {
    val uiState: StateFlow<WalletUiState> = observeWallet()
        .map { summary -> summary.toUiState() }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = WalletUiState.Loading
        )

    fun refresh() {
        viewModelScope.launch { syncWallet() }
    }
}`,
    usecase: `class ObserveWalletUseCase @Inject constructor(
    private val repository: WalletRepository
) {
    operator fun invoke(): Flow<WalletSummary> =
        combine(
            repository.observeTransactions(),
            repository.observeMonthlyBudget()
        ) { transactions, budget ->
            val spent = transactions.sumOf { it.amountIdr }
            WalletSummary(
                balanceIdr = budget.limitIdr - spent,
                usageRatio = (spent.toFloat() / budget.limitIdr).coerceIn(0f, 1f),
                recent = transactions.take(20)
            )
        }
}`,
    repository: `class OfflineFirstWalletRepository @Inject constructor(
    private val dao: TransactionDao,
    private val api: WalletApiService
) : WalletRepository {
    override fun observeTransactions(): Flow<List<Transaction>> =
        dao.observeAll().map { list -> list.map { it.asDomain() } }

    override suspend fun sync(): Result<Unit> = runCatching {
        val remote = api.fetchRecentTransactions()
        dao.upsertAll(remote.map { it.asEntity() })
    }
}`
  };

  // Elements
  const html = document.documentElement;
  const header = document.getElementById('siteHeader');
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const projectsGrid = document.getElementById('projectsGrid');
  const filterGroup = document.getElementById('projectFilters');

  const heroImg = document.getElementById('heroShowcaseImg');
  const heroCat = document.getElementById('heroShowcaseCat');
  const heroTitle = document.getElementById('heroShowcaseTitle');
  const heroOpenDetailBtn = document.getElementById('heroOpenDetailBtn');
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  let activeShowcaseId = 'sakunusa';

  const archTabs = document.querySelectorAll('.arch-step');
  const codeFilePath = document.getElementById('codeFilePath');
  const codeDisplay = document.getElementById('codeDisplay');
  const codeFootnote = document.getElementById('codeFootnote');
  const copyCodeBtn = document.getElementById('copyCodeBtn');
  let activeLayer = 'ui';

  const modal = document.getElementById('projectModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalCloseSecondary = document.getElementById('modalCloseSecondary');
  const modalDiscussBtn = document.getElementById('modalDiscussBtn');
  let lastFocused = null;

  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(successMsg);
    }
  }

  // Theme initialization
  const savedTheme = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  html.setAttribute('data-theme', savedTheme || (prefersDark ? 'dark' : 'light'));

  themeToggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });

  // Sticky header border
  window.addEventListener(
    'scroll',
    () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  // Mobile menu
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    mobileMenu.hidden = expanded;
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Hero showcase switcher
  function setShowcase(id) {
    const project = PROJECTS.find((p) => p.id === id);
    if (!project) return;
    activeShowcaseId = id;
    heroImg.style.opacity = '0.35';
    setTimeout(() => {
      heroImg.src = project.image;
      heroImg.alt = project.alt;
      heroImg.style.opacity = '1';
    }, 110);
    heroCat.textContent = `${project.categoryLabel} • ${project.year}`;
    heroTitle.textContent = `${project.title} — ${project.subtitle}`;
    showcaseTabs.forEach((tab) => {
      const active = tab.dataset.showcase === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  showcaseTabs.forEach((tab) => {
    tab.addEventListener('click', () => setShowcase(tab.dataset.showcase));
  });

  heroOpenDetailBtn.addEventListener('click', () => openModal(activeShowcaseId));

  // Render projects
  function renderProjects(filter = 'all') {
    const filtered =
      filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    projectsGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="project-card" tabindex="0" role="button" data-project-id="${p.id}" aria-label="Lihat studi kasus ${p.title}">
        <div class="project-thumb">
          <img src="${p.image}" alt="${p.alt}" loading="lazy" width="960" height="720" />
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${p.categoryLabel} • ${p.year}</span>
            <span class="project-stat">${p.stat}</span>
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
          <div class="project-foot">
            <ul class="tag-list">
              ${p.tags.slice(0, 3).map((t) => `<li class="tag">${t}</li>`).join('')}
            </ul>
            <span class="project-arrow">Detail →</span>
          </div>
        </div>
      </article>`
      )
      .join('');

    projectsGrid.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', () => openModal(card.dataset.projectId));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(card.dataset.projectId);
        }
      });
    });
  }

  renderProjects();

  filterGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterGroup.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');
    renderProjects(btn.dataset.filter);
  });

  // Case study modal
  function openModal(id) {
    const p = PROJECTS.find((item) => item.id === id);
    if (!p) return;
    lastFocused = document.activeElement;
    document.getElementById('modalCategory').textContent = `${p.categoryLabel} • ${p.year}`;
    document.getElementById('modalTitle').textContent = `${p.title} — ${p.subtitle}`;
    const img = document.getElementById('modalImage');
    img.src = p.image;
    img.alt = p.alt;
    document.getElementById('modalChallenge').textContent = p.challenge;
    document.getElementById('modalSolution').textContent = p.solution;
    document.getElementById('modalMetrics').innerHTML = p.metrics
      .map((m) => `<div><dt>${m.label}</dt><dd>${m.value}</dd></div>`)
      .join('');
    document.getElementById('modalTags').innerHTML = p.tags
      .map((t) => `<li class="tag">${t}</li>`)
      .join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeModalBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  closeModalBtn.addEventListener('click', closeModal);
  modalCloseSecondary.addEventListener('click', closeModal);
  modalDiscussBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  // Architecture code explorer
  function setArchLayer(layer) {
    const entry = ARCH_LAYERS[layer];
    if (!entry) return;
    activeLayer = layer;
    codeFilePath.textContent = entry.path;
    codeDisplay.innerHTML = entry.code;
    codeFootnote.textContent = entry.note;
    archTabs.forEach((tab) => {
      const active = tab.dataset.layer === layer;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  setArchLayer('ui');
  archTabs.forEach((tab) => {
    tab.addEventListener('click', () => setArchLayer(tab.dataset.layer));
  });

  copyCodeBtn.addEventListener('click', () => {
    copyText(RAW_CODE[activeLayer], 'Potongan kode Kotlin disalin ke clipboard');
  });

  // Copy email buttons
  document.getElementById('copyEmailHero').addEventListener('click', () => {
    copyText(EMAIL, `Email disalin: ${EMAIL}`);
  });
  document.getElementById('copyEmailFooter').addEventListener('click', () => {
    copyText(EMAIL, `Email disalin: ${EMAIL}`);
  });

  // Contact form
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const message = document.getElementById('senderMessage').value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || message.length < 10) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent =
        'Mohon lengkapi nama, alamat email yang valid, dan pesan minimal 10 karakter.';
      return;
    }

    feedback.className = 'form-feedback is-success';
    feedback.textContent = `Terima kasih, ${name}. Pesan Anda siap diteruskan ke ${EMAIL} (demo front-end).`;
    showToast('Pesan berhasil diverifikasi');
    form.reset();
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Active nav link on scroll
  const navLinks = document.querySelectorAll('.primary-nav .nav-link');
  const sections = ['proyek', 'keahlian', 'arsitektur', 'pengalaman', 'tulisan']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                'is-active',
                link.getAttribute('href') === `#${entry.target.id}`
              );
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }
})();
