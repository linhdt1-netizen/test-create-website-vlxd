const Header = () => (
  <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e5e7eb] bg-white/95 px-4 py-3 backdrop-blur-md dark:border-b-gray-800 dark:bg-background-dark/95 lg:px-10">
    <div className="flex items-center gap-8">
      <div className="flex items-center gap-3 text-primary">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
          <span className="material-symbols-outlined text-3xl text-primary">apartment</span>
        </div>
        <h2 className="text-text-dark text-xl font-bold leading-tight tracking-tight dark:text-white">Gạch & VLXD</h2>
      </div>
      <nav className="hidden items-center gap-8 lg:flex">
        <a className="text-sm font-medium leading-normal text-text-dark hover:text-primary dark:text-gray-200 dark:hover:text-primary" href="#">Trang chủ</a>
        <a className="text-sm font-medium leading-normal text-text-dark hover:text-primary dark:text-gray-200 dark:hover:text-primary" href="#">Sản phẩm</a>
        <a className="text-sm font-medium leading-normal text-text-dark hover:text-primary dark:text-gray-200 dark:hover:text-primary" href="#">Dự án</a>
        <a className="text-sm font-medium leading-normal text-text-dark hover:text-primary dark:text-gray-200 dark:hover:text-primary" href="#">Về chúng tôi</a>
        <a className="text-sm font-medium leading-normal text-text-dark hover:text-primary dark:text-gray-200 dark:hover:text-primary" href="#">Liên hệ</a>
      </nav>
    </div>
    <div className="flex flex-1 justify-end gap-4">
      <label className="relative hidden h-10 w-full max-w-xs flex-col md:flex">
        <div className="flex h-full w-full items-stretch rounded-lg bg-[#f0f2f4] dark:bg-gray-800">
          <div className="flex items-center justify-center pl-4 text-[#617589]">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input className="flex h-full w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg bg-transparent px-4 pl-2 text-base font-normal leading-normal text-text-dark placeholder:text-[#617589] focus:border-none focus:outline-0 focus:ring-0 dark:text-white" placeholder="Tìm kiếm sản phẩm..." />
        </div>
      </label>
      <button className="flex items-center justify-center rounded-lg bg-primary p-2 text-white transition-colors hover:bg-blue-600 md:hidden">
        <span className="material-symbols-outlined">menu</span>
      </button>
    </div>
  </header>
);

const Hero = () => (
  <section className="relative flex min-h-[600px] flex-col justify-center overflow-hidden bg-white dark:bg-background-dark">
    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA8G-bSxrj6tf64Doi28Rzn28rvQ1BHQieO63x0JlMYU03NaCYVv3jckg7-AKUJdFmhVYWCLYopShYIFrVcnPZ-MumUVsFoD7GxDOyCnR9YHzj-Q0SA7agwWzoQD914RbLFtg92yPP8wdq1gLD_sWj7cEW9ykHapioxuMbS_Usu9-cIiD6KDSrsO4fsrqJqAPDyrBZXRUwD1Mq9vqoV9dPGOiD7v6isI4MTgBj1CAbQt1Ey9iQcDPwOLpgozRH_bxCm1UzgFT01naEa")' }}>
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/20"></div>
    </div>
    <div className="layout-container relative z-10 mx-auto flex h-full w-full max-w-[1200px] flex-col px-4 py-20 lg:px-10">
      <div className="flex max-w-[720px] flex-col gap-6 text-white animate-fade-in-up">
        <h1 className="font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Nâng Tầm Không Gian Sống
        </h1>
        <p className="max-w-[560px] text-lg font-light leading-relaxed text-gray-200 sm:text-xl">
          Kiến tạo vẻ đẹp bền vững với bộ sưu tập gạch ốp lát và vật liệu xây dựng cao cấp. Sự lựa chọn hoàn hảo cho ngôi nhà mơ ước của bạn.
        </p>
        <div className="flex flex-wrap gap-4 pt-4">
          <button className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-8 text-base font-bold tracking-wide text-white transition-transform hover:scale-105 hover:bg-blue-600">
            <span>Khám Phá Bộ Sưu Tập</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
          <button className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-8 text-base font-bold tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-white/20">
            <span>Liên Hệ Tư Vấn</span>
          </button>
        </div>
      </div>
    </div>
  </section>
);

const CategoryItem = ({ icon, title }: { icon: string; title: string }) => (
  <a className="group flex flex-col items-center gap-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/20 hover:shadow-md dark:border-gray-800 dark:bg-gray-900" href="#">
    <div className="flex size-16 items-center justify-center rounded-full bg-blue-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white dark:bg-blue-900/20">
      <span className="material-symbols-outlined text-3xl">{icon}</span>
    </div>
    <h3 className="text-center font-semibold text-text-dark dark:text-white group-hover:text-primary">{title}</h3>
  </a>
);

const Categories = () => (
  <section className="py-16 lg:py-24 bg-white dark:bg-background-dark">
    <div className="mx-auto max-w-[1200px] px-4 lg:px-10">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-text-dark dark:text-white sm:text-4xl">Danh Mục Vật Liệu</h2>
        <p className="mt-3 text-lg text-text-light dark:text-gray-400">Đa dạng chủng loại đáp ứng mọi nhu cầu công trình</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <CategoryItem icon="grid_view" title="Gạch Ceramic" />
        <CategoryItem icon="texture" title="Đá Granite" />
        <CategoryItem icon="filter_b_and_w" title="Đá Marble" />
        <CategoryItem icon="foundation" title="Gạch Xây" />
        <CategoryItem icon="construction" title="Xi Măng" />
      </div>
    </div>
  </section>
);

const ProductCard = ({ category, title, size, image }: { category: string; title: string; size: string; image: string }) => (
  <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-lg dark:bg-gray-800">
    <div className="aspect-[4/3] w-full overflow-hidden bg-gray-200">
      <div className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url("${image}")` }}></div>
    </div>
    <div className="p-4">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">{category}</p>
      <h3 className="text-lg font-bold text-text-dark dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-text-light dark:text-gray-400">{size}</p>
      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-700">
        <span className="font-bold text-text-dark dark:text-white">Liên hệ</span>
        <button className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white">
          <span className="material-symbols-outlined text-lg">add</span>
        </button>
      </div>
    </div>
  </div>
);

const FeaturedProducts = () => (
  <section className="py-16 bg-background-light dark:bg-gray-900/50">
    <div className="mx-auto max-w-[1200px] px-4 lg:px-10">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-text-dark dark:text-white">Sản Phẩm Nổi Bật</h2>
          <p className="mt-2 text-text-light dark:text-gray-400">Những mẫu gạch được ưa chuộng nhất hiện nay</p>
        </div>
        <a className="flex items-center gap-1 font-semibold text-primary hover:text-blue-600" href="#">
          Xem tất cả <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </a>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <ProductCard category="Ceramic" title="Gạch Vân Đá Beige" size="Kích thước: 60x60cm" image="https://lh3.googleusercontent.com/aida-public/AB6AXuC-3rtoXQY-_uChgAyZvZCz18v7aU2sbMz3egLKteT9isD8v29UwF8kTIs1vyHoTSj4iNTmkEguIRGq34ckiehi1OxlDwgJzFf-eyQfDqg4BD11Q_4zH6TDSA7_0czeXq0StUBoc4bFIkrA4Tk4CgBGJ7B-MLaDlZSSE-rENSeqEekDvvlLL2LKs-BPA5g6zVe3fLAdpjxu7DMOOEI0IAUbisU0DK8PKtWjPIZF0Vsd89RyjxH2r46JR4xtj9CUnSxTavi8BpLbOhNE" />
        <ProductCard category="Marble" title="Đá Marble Đen Tia Chớp" size="Kích thước: 80x80cm" image="https://lh3.googleusercontent.com/aida-public/AB6AXuCaU2hQGG1toRKRZRs1fr-ouZZGzJv9JPhFLmm5BEg4-Z_SDaeOzrvdtC_PNEnOhUhHaoBrlQuR0zHvMC4R2Wu6IZ89Fvd6j-oWb4ws_VVHw8GmEGHc8c0BPO-srglWiWqdBFM0P84unjAbhb9GDr80O9UwXSXtsiIk1xvlPCcTH1euVEwj_cNqpLkfwPqXfcBXe9-Ih-2M8pgJUUNi9pipGUJNBNPZvMFMc9UxGyZWO_9skOBPQ2weO9H-ijLKiaZTT3ine8BVMayP" />
        <ProductCard category="Gạch Giả Gỗ" title="Gạch Vân Gỗ Sồi" size="Kích thước: 15x90cm" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDJKu54ogCA5pA0Sh-CiAiSmv4wDpTdZ8stDHw-38N2jacNRShbd1dX2zawTKPoJRvWxkUh6ISbQg1Ckx305MacBUpDJIlz_dbldZjGRvIZkxfVU7r5UcFKg1Lx3olQBOWN5FPuJCmjAAHkBHrkjJuy0WUWHLDeaLbc93m5NOnu766ZwjmyJ1aXJmhbtaU1YkUPVknN1JO5XLw_NwugifLElidLeTlOR8KEZWCVIHOTRRuCyvPJjOU188bvpirvAxrL78IfzvI6eptB" />
        <ProductCard category="Vật Liệu Thô" title="Xi Măng PCB40" size="Bao 50kg" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBVlDugZ21RGBDRoq_sADJh4VnJEDTf1pGhcKana-euXCh9Znk8DRRUPpll8qwltLhuQ5-PSp-sxbCJIeksx_iHunXmoUOR-eF7RKxt4xyrJUPLGJgjPosrgDJh8FoO_XXgz_rqPAPxPaPpqQX5pESsYYqU0QPTrrfn-Wm_alQvMMp5b8GAauVKbV8G2LnrCoQd0ocl9lJ-cITOlz7Rmt5bTBwQgT_oGGkjOVsykJ_6rzU7fSgr_PjLfD1MN_mxstCtl2zfUiwdSqU5" />
      </div>
    </div>
  </section>
);

const FeatureItem = ({ icon, title, description }: { icon: string; title: string; description: string }) => (
  <div className="flex items-start gap-4">
    <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
      <span className="material-symbols-outlined text-2xl">{icon}</span>
    </div>
    <div>
      <h3 className="text-lg font-bold text-text-dark dark:text-white">{title}</h3>
      <p className="mt-1 text-sm text-text-light dark:text-gray-400">{description}</p>
    </div>
  </div>
);

const WhyChooseUs = () => (
  <section className="py-16 lg:py-24 bg-white dark:bg-background-dark">
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-4 lg:flex-row lg:items-center lg:gap-16 lg:px-10">
      <div className="flex flex-1 flex-col gap-6">
        <h2 className="text-3xl font-black leading-tight tracking-tight text-text-dark dark:text-white sm:text-4xl">
          Tại Sao Chọn Chúng Tôi?
        </h2>
        <p className="text-lg text-text-light dark:text-gray-300">
          Chúng tôi cam kết mang lại giá trị bền vững cho mọi công trình với sự tận tâm và chuyên nghiệp hàng đầu.
        </p>
        <div className="mt-4 grid gap-6 sm:grid-cols-1">
          <FeatureItem icon="public" title="Chất lượng Quốc tế" description="Sản phẩm nhập khẩu và sản xuất đạt tiêu chuẩn ISO, kiểm định nghiêm ngặt trước khi xuất xưởng." />
          <FeatureItem icon="local_shipping" title="Giao hàng Nhanh chóng" description="Đội ngũ vận tải chuyên nghiệp, đảm bảo giao hàng tận chân công trình trong vòng 24h nội thành." />
          <FeatureItem icon="support_agent" title="Tư vấn Chuyên nghiệp" description="Đội ngũ kiến trúc sư và kỹ sư giàu kinh nghiệm sẵn sàng hỗ trợ giải pháp tối ưu nhất." />
        </div>
        <div className="pt-4">
          <button className="rounded-lg bg-text-dark px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-background-dark dark:hover:bg-gray-200">
            Tìm hiểu thêm về công ty
          </button>
        </div>
      </div>
      <div className="relative flex-1">
        <div className="relative overflow-hidden rounded-2xl">
          <div className="aspect-[4/5] bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBENcXBRwdd-32EB95uCBJGqOucBoi8-sis50gedoCShHWBIqOgz1FDzdphBeadCA8dgNByJsHeiABDLDgDELCOzdnzLcWfjB5L_JQ634AeV1u6n0_xn6pITX-STkW5U7avpnBNegLUepMSiTNF_Lmsx7xGYB12HUSIPkp-RHtJCz1lgkOTe-4XIeAj2hUSOGV37I0q0_g6mj6zvaNjfCGfh7KVdgUdTki4Rkwmis1ipNnYWfp4XOM-l4q_czBefA5a6PjDMiAbwkLO")' }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <div className="text-4xl font-black text-primary">15+</div>
            <div className="mt-1 text-lg font-medium">Năm kinh nghiệm trong ngành vật liệu xây dựng</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProjectCard = ({ title, subtitle, image, large = false }: { title: string; subtitle: string; image: string; large?: boolean }) => (
  <div className={`group relative aspect-square overflow-hidden rounded-lg md:aspect-[4/3] ${large ? 'md:col-span-2 lg:col-span-1' : ''}`}>
    <div className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url("${image}")` }}></div>
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100"></div>
    <div className="absolute bottom-0 left-0 p-6">
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-sm text-gray-300">{subtitle}</p>
    </div>
  </div>
);

const ProjectShowcase = () => (
  <section className="py-16 bg-background-light dark:bg-gray-900/50">
    <div className="mx-auto max-w-[1200px] px-4 lg:px-10">
      <h2 className="mb-10 text-center text-3xl font-bold text-text-dark dark:text-white">Dự Án Tiêu Biểu</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard title="Biệt thự Riverside" subtitle="Đá ốp lát & Gạch sân vườn" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBdxJULbIZNzwW4ezu3d6ahKgLvUbaoVL6w4xXvYMamw57dlLqLtyUKm06hhY9tnJHIQW8h1KQwmNa13sYk0rwO4SDnOKEASDiQb5lZc0n7xvswD7M3HNrSJVce1NBbjIg2wF8c5I4hStO6eVsdUC1ut_8w7Nli80cI7hR4alaRyzc-M94sLbFufX5JKbjGEb_8vxU6ApmaN2UHXcHyqpOcyN7DDDvFPT-uC8DX5wtU0KUJGNCVUwXQa8abohsN8ZGGufewSz4Vnl0u" />
        <ProjectCard title="Chung cư cao cấp SkyCity" subtitle="Gạch lát nền 80x80" image="https://lh3.googleusercontent.com/aida-public/AB6AXuAKN-1tWR1ZRucjIWqkP1vIBauMsKRy4778Pdk8aXqY-5kAI1gkI3HuiC1TQVjNNsNNEvCZceDn8bUYaymqERx1Kntm_jeGoSBpN_6EUZIMtN5oMrSjjxTqL7l8qGTork0HPRcm9vcyC6uQMasb30Lc3fSbcAi6k6_x1VY7NAZuELuVMpqHI7qODcqfn8xvctABRTc1sMBSGtz_-Tvqfw8GfqpgdLRcKo2jN7R0F4vsroOV7LPWpPYxNK4pWsLtBGMhfGGXOSCAc877" />
        <ProjectCard title="Toà nhà TechHub" subtitle="Đá Granite sảnh chính" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDsVQqJUMBeCJlPfndpjSfG3p4cOj45JYY26wP_iuK46CgPcu1n6NQJk-0NhKL3fM8d8e7F0lj7aowLxOOTBF0iMq5cpppJ9kwHisix8Zfi206bTmJzUW84R8XIgsKZM9_IEIMcXlE5YrVf-Uu2GnQioOxRAwMXCPpuOePH51eMVku0CBKowzBZ_m03bpsl0Oams2o8kLYfbNVQWWHcADRbM0fMhOFUBUlCMKbz7KaUFJAhHA5l4b8iq-ZFADw9Ar5N3p2LvAQ90iK9" large />
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="py-20 bg-primary">
    <div className="mx-auto max-w-[960px] px-4 text-center">
      <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Nhận Báo Giá Cho Dự Án Của Bạn</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
        Để lại thông tin, chúng tôi sẽ gửi bảng báo giá chi tiết và catalogue sản phẩm mới nhất trong vòng 30 phút.
      </p>
      <div className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row">
        <input className="flex-1 rounded-lg border-0 px-4 py-3 text-text-dark focus:ring-2 focus:ring-blue-300" placeholder="Email của bạn" type="email" />
        <button className="rounded-lg bg-background-dark px-6 py-3 font-bold text-white transition-colors hover:bg-gray-800">Gửi Yêu Cầu</button>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white pt-16 pb-8 text-text-dark dark:bg-background-dark dark:text-gray-300">
    <div className="mx-auto max-w-[1200px] px-4 lg:px-10">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2 text-primary">
            <div className="flex size-8 items-center justify-center rounded bg-primary/10">
              <span className="material-symbols-outlined text-2xl">apartment</span>
            </div>
            <span className="text-lg font-bold text-text-dark dark:text-white">Gạch & VLXD</span>
          </div>
          <p className="text-sm leading-relaxed text-text-light dark:text-gray-400">
            Đơn vị cung cấp vật liệu xây dựng uy tín hàng đầu, mang đến vẻ đẹp hoàn mỹ cho hàng triệu ngôi nhà Việt.
          </p>
          <div className="mt-6 flex gap-4">
            <a className="text-text-light hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="#"><span className="material-symbols-outlined">public</span></a>
            <a className="text-text-light hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="#"><span className="material-symbols-outlined">mail</span></a>
            <a className="text-text-light hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="#"><span className="material-symbols-outlined">call</span></a>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-dark dark:text-white">Sản Phẩm</h4>
          <ul className="flex flex-col gap-3 text-sm text-text-light dark:text-gray-400">
            <li><a className="hover:text-primary" href="#">Gạch ốp lát</a></li>
            <li><a className="hover:text-primary" href="#">Đá tự nhiên</a></li>
            <li><a className="hover:text-primary" href="#">Gạch xây dựng</a></li>
            <li><a className="hover:text-primary" href="#">Xi măng & Cốt thép</a></li>
            <li><a className="hover:text-primary" href="#">Thiết bị vệ sinh</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-dark dark:text-white">Hỗ Trợ</h4>
          <ul className="flex flex-col gap-3 text-sm text-text-light dark:text-gray-400">
            <li><a className="hover:text-primary" href="#">Chính sách bảo hành</a></li>
            <li><a className="hover:text-primary" href="#">Vận chuyển & Giao nhận</a></li>
            <li><a className="hover:text-primary" href="#">Đổi trả hàng hóa</a></li>
            <li><a className="hover:text-primary" href="#">Hướng dẫn thanh toán</a></li>
            <li><a className="hover:text-primary" href="#">Câu hỏi thường gặp</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-dark dark:text-white">Liên Hệ</h4>
          <ul className="flex flex-col gap-4 text-sm text-text-light dark:text-gray-400">
            <li className="flex gap-3">
              <span className="material-symbols-outlined shrink-0 text-primary">location_on</span>
              <span>123 Đường Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh</span>
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined shrink-0 text-primary">phone_iphone</span>
              <span>Hotline: 1900 1234</span>
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined shrink-0 text-primary">email</span>
              <span>sales@gachvlxd.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-16 border-t border-gray-100 py-6 text-center text-sm text-text-light dark:border-gray-800 dark:text-gray-500">
        © 2023 Gạch & VLXD Company. All rights reserved. Design for demo purposes.
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-body">
      <Header />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Categories />
        <FeaturedProducts />
        <WhyChooseUs />
        <ProjectShowcase />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
