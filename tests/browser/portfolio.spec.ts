import {test,expect} from '@playwright/test';
const labels=['Profile','E-commerce','Advertising','Films','SAVE SLOT','LAST RESCUE','Process','Resume','Contact'];
const browserErrors=new WeakMap<import('@playwright/test').Page,string[]>();
test.beforeEach(async({page})=>{const errors:string[]=[];browserErrors.set(page,errors);page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});});
test.afterEach(async({page})=>expect(browserErrors.get(page)).toEqual([]));
async function settle(page:import('@playwright/test').Page){
  await expect(page.getByRole('dialog')).toHaveCSS('opacity','1');
  await expect(page.locator('.window-scroll > div')).toHaveCSS('opacity','1');
  await page.evaluate(()=>document.fonts.ready);
}
test('nine icons replace one window; expand, restore, close, Escape and focus return',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await page.goto('/',{waitUntil:'domcontentloaded'});await expect(page.getByRole('dialog')).toHaveCount(0);
  for(const label of labels){await page.getByRole('link',{name:label+' 열기',exact:true}).click();await expect(page.getByRole('dialog')).toHaveCount(1);await expect(page.getByRole('heading',{name:label,exact:true,level:2})).toBeVisible();}
  await settle(page);const normal=await page.getByRole('dialog').boundingBox();
  await page.getByRole('button',{name:'창 전체화면 확대'}).click();
  await expect.poll(async()=>(await page.getByRole('dialog').boundingBox())!.width).toBeGreaterThan(normal!.width+100);
  await page.getByRole('button',{name:'창 크기 복원'}).click();await expect.poll(async()=>Math.abs((await page.getByRole('dialog').boundingBox())!.width-normal!.width)).toBeLessThan(2);
  await page.getByRole('button',{name:'창 닫기'}).click();await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('link',{name:'Profile 열기',exact:true}).click();await settle(page);await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);await expect(page.getByRole('link',{name:'Profile 열기',exact:true})).toBeFocused();
  expect(errors).toEqual([]);
});
test('commerce filters, overview, result, process, AI workflow and independent detail scroll',async({page})=>{
  await page.goto('/#/e-commerce');await expect(page.locator('.project-card')).toHaveCount(2);
  await settle(page);
  await expect(page.locator('.project-card .tags,.project-card .project-open')).toHaveCount(0);
  for(const subtitle of await page.locator('.project-card .card-subtitle').all())await expect(subtitle).toBeInViewport({ratio:1});
  await page.getByRole('button',{name:'MARKETING',exact:true}).click();await expect(page.getByText('등록된 프로젝트가 없습니다.')).toBeVisible();
  await page.getByRole('button',{name:'ALL',exact:true}).click();await page.locator('.project-card').first().click();
  await expect(page).toHaveURL(/#\/project\/commerce-01$/);await expect(page.locator('.project-first-spread .project-info')).toBeVisible();
  const art=await page.locator('.project-first-spread .overview-art').boundingBox(),info=await page.locator('.project-info').boundingBox();
  expect(info!.x).toBeGreaterThan(art!.x+art!.width);
  await page.getByRole('button',{name:'이미지 3',exact:true}).click();await expect(page.getByRole('button',{name:'이미지 3',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.getByRole('link',{name:'CASE STUDY 보기 ↗'}).click();await expect(page).toHaveURL(/\/result$/);
  await page.getByRole('link',{name:'프로세스',exact:true}).click();await expect(page.getByRole('heading',{name:'광고로 확장한 메시지',exact:true})).toBeVisible();
  await page.getByRole('link',{name:'AI 활용 과정',exact:true}).click();await expect(page.getByRole('heading',{name:'AI 활용 과정',exact:true})).toBeVisible();
  await page.getByRole('link',{name:'결과물',exact:true}).click();await page.getByRole('link',{name:'상세페이지 전체 보기 ↗'}).click();
  await expect(page.getByAltText('첫날밤 박스 전체 상세페이지')).toBeVisible();await expect.poll(()=>page.getByAltText('첫날밤 박스 전체 상세페이지').evaluate((n:HTMLImageElement)=>n.naturalHeight)).toBe(11858);await page.locator('.window-scroll').evaluate(el=>el.scrollTop=el.scrollHeight);
  expect(await page.evaluate(()=>window.scrollY)).toBe(0);expect(await page.locator('.window-scroll').evaluate(el=>el.scrollTop)).toBeGreaterThan(500);
  await page.reload();await expect(page.getByRole('heading',{name:'First Night Box',exact:true})).toBeVisible();
});
test('advertising campaign, tabs and image expansion use the same window',async({page})=>{
  await page.goto('/#/advertising');await expect(page.getByRole('heading',{name:'Awareness',exact:true})).toBeVisible();
  await page.getByRole('link',{name:'02 / CONVERSION',exact:true}).click();await expect(page.getByRole('heading',{name:'Conversion',exact:true})).toBeVisible();
  await page.getByRole('link',{name:'광고 이미지 확대'}).click();await expect(page.getByRole('heading',{name:'Conversion / MAIN VISUAL'})).toBeVisible();await expect(page.getByRole('dialog')).toHaveCount(1);
  await page.getByRole('button',{name:'뒤로 가기'}).click();await page.getByRole('link',{name:'프로세스',exact:true}).click();await expect(page.getByRole('heading',{name:'기획 의도',exact:true})).toBeVisible();
});
test('new detail, ad formats and process artwork load; perfume is absent and existing content stays intact',async({page})=>{
  test.setTimeout(60000);
  const requests:string[]=[];page.on('request',r=>{if(['image','media'].includes(r.resourceType()))requests.push(new URL(r.url()).pathname);});
  await page.goto('/');await page.evaluate(()=>document.fonts.ready);await expect(page.getByRole('heading',{name:'YUBIN LEE',exact:true})).toBeVisible();
  await expect(page.locator('.mobius')).toHaveCount(2);
  await page.goto('/#/project/commerce-02');await settle(page);await expect(page.getByRole('heading',{name:'Picnic Light Kit',exact:true})).toBeVisible();
  await expect(page.locator('.thumbnail-strip button')).toHaveCount(11);
  expect(await page.locator('.thumbnail-strip img').evaluateAll(ns=>new Set(ns.map(n=>n.getAttribute('src'))).size)).toBe(11);
  await page.getByRole('button',{name:'이미지 3',exact:true}).click();await expect(page.getByAltText('Picnic Light Kit 이미지 3')).toHaveAttribute('src',/picnic-flatlay\.jpg$/);
  await page.getByRole('button',{name:'이미지 11',exact:true}).click();await expect(page.getByAltText('Picnic Light Kit 이미지 11')).toHaveAttribute('src',/picnic-band-card\.jpg$/);
  expect(await page.locator('.thumbnail-strip').evaluate(n=>n.scrollLeft)).toBeGreaterThan(0);
  expect(await page.locator('.window-scroll').evaluate(n=>n.scrollWidth-n.clientWidth)).toBeLessThanOrEqual(1);
  await page.goto('/#/project/commerce-02/detail-page');await settle(page);await expect.poll(()=>page.getByAltText('피크닉 라이트 키트 전체 상세페이지').evaluate((n:HTMLImageElement)=>n.naturalHeight),{timeout:12000}).toBe(9800);
  await page.locator('.window-scroll').evaluate(n=>n.scrollTop=n.scrollHeight);expect(await page.locator('.window-scroll').evaluate(n=>n.scrollTop)).toBeGreaterThan(500);expect(await page.evaluate(()=>window.scrollY)).toBe(0);
  await page.goto('/#/project/commerce-02/process');await settle(page);await expect(page.getByRole('heading',{name:'가격 책정 근거',exact:true})).toBeVisible();await expect(page.getByText(/실제 판매 중인 유사 제품의 판매가를 참고해 가격을 책정했습니다/)).toContainText('24,900원');
  for(const path of ['advertising','project/advertising-02/result']){
    await page.goto('/#/'+path);await settle(page);await expect(page.locator('.ad-art-grid img')).toHaveCount(3);
    await expect.poll(()=>page.locator('.ad-art-grid img').evaluateAll(ns=>ns.every(n=>(n as HTMLImageElement).complete&&(n as HTMLImageElement).naturalWidth>0)),{timeout:12000}).toBe(true);
    expect(await page.locator('.ad-story img').evaluate((n:HTMLImageElement)=>[n.naturalWidth,n.naturalHeight])).toEqual([1080,1920]);
    expect(await page.locator('.ad-banner img').evaluate((n:HTMLImageElement)=>[n.naturalWidth,n.naturalHeight])).toEqual([1200,628]);
  }
  for(const path of ['project/commerce-02/process','project/commerce-02/ai-workflow','project/advertising-01/process','project/advertising-02/ai-workflow','process']){await page.goto('/#/'+path);await settle(page);await expect(page.locator('.window-scroll [data-project-placeholder]')).toHaveCount(0);expect(await page.locator('.window-scroll img').count()).toBeGreaterThan(0);}
  await page.goto('/#/save-slot');await settle(page);await expect(page.locator('.social-grid img')).toHaveCount(6);
  await page.locator('.social-grid img').last().scrollIntoViewIfNeeded();await page.waitForLoadState('networkidle');
  await page.goto('/#/films');await settle(page);await expect(page.locator('video source')).toHaveAttribute('src',/media\/films\/mountain-dew\.mp4$/);
  await expect(page.locator('.film-thumbnails a')).toHaveCount(3);await expect(page.getByRole('heading',{name:'Unleash the Dew',exact:true})).toBeVisible();
  const dew=page.locator('.section-films video');
  await dew.evaluate((n:HTMLVideoElement)=>{n.muted=true;return n.play()});
  await expect.poll(()=>dew.evaluate((n:HTMLVideoElement)=>n.duration)).toBeGreaterThan(19);
  await expect.poll(()=>dew.evaluate((n:HTMLVideoElement)=>n.currentTime)).toBeGreaterThan(.1);
  await dew.evaluate((n:HTMLVideoElement)=>n.pause());
  await page.locator('.film-thumbnails a[href$="/film-02"]').click();
  await expect(page.locator('video source')).toHaveAttribute('src',/media\/films\/bonghwang\.mp4$/);
  expect(requests.every(p=>p.includes('/assets/desktop/')||p.includes('/media/saveslot/')||p.includes('/media/films/')||p.includes('/media/portfolio-visuals-v01/')||p.includes('/media/picnic-expansion-v02/')||p.includes('/media/saveslot-process-v01/')||p.includes('/media/last-rescue-v01/'))).toBe(true);
  const broken=await page.locator('img').evaluateAll(ns=>ns.filter(n=>!(n as HTMLImageElement).complete||(n as HTMLImageElement).naturalWidth===0).map(n=>n.getAttribute('src')));expect(broken).toEqual([]);
});
test('mobile and tablet layouts: all icons, full-screen content, focus trap, no overflow',async({page})=>{
  for(const size of [{width:320,height:568},{width:390,height:844},{width:768,height:1024}]){
    await page.setViewportSize(size);await page.goto('/');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    for(const label of labels){await page.getByRole('link',{name:label+' 열기',exact:true}).click();await expect(page.getByRole('heading',{name:label,exact:true,level:2})).toBeVisible();await expect(page.getByRole('dialog')).toHaveCount(1);expect(await page.locator('.window-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);await page.getByRole('button',{name:'창 닫기'}).click();await expect(page.getByRole('dialog')).toHaveCount(0);}
    await page.goto('/#/project/commerce-01');await settle(page);
    expect((await page.getByRole('dialog').boundingBox())!.width).toBeGreaterThan(size.width-24);
    await page.getByRole('button',{name:'창 닫기'}).focus();await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:'이미지 1',exact:true})).toBeFocused();
    await page.getByRole('button',{name:'창 닫기'}).focus();await page.keyboard.press('Shift+Tab');await expect(page.getByRole('button',{name:'뒤로 가기'})).toBeFocused();await page.keyboard.press('Shift+Tab');await expect(page.getByRole('link',{name:'CASE STUDY 보기 ↗'})).toBeFocused();
    await page.goto('/#/project/commerce-02');await settle(page);await page.getByRole('button',{name:'이미지 11',exact:true}).click();await expect(page.getByAltText('Picnic Light Kit 이미지 11')).toHaveAttribute('src',/picnic-band-card\.jpg$/);expect(await page.locator('.window-scroll').evaluate(n=>n.scrollWidth<=n.clientWidth)).toBe(true);
  }
});
test('reduced motion, invalid links, reload and local desktop captures',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/#/unknown');await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.goto('/');await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:'.local/source-desktop-home.png',fullPage:true});
  await page.goto('/#/e-commerce');await settle(page);await page.screenshot({path:'.local/source-desktop-commerce.png'});
  await page.goto('/#/project/commerce-01/result');await settle(page);await page.screenshot({path:'.local/source-desktop-project.png'});
  await page.setViewportSize({width:390,height:844});await page.goto('/');await page.screenshot({path:'.local/source-mobile-home.png',fullPage:true});
  await page.goto('/#/profile');await settle(page);await page.screenshot({path:'.local/source-mobile-profile.png'});
  await page.goto('/#/project/commerce-01/result');await settle(page);await page.screenshot({path:'.local/source-mobile-project.png'});
  await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('large readable windows, real SAVE SLOT process and connected game/channel',async({page})=>{
  test.setTimeout(60000);
  for(const size of [{width:1907,height:918},{width:1366,height:657}]){
    await page.setViewportSize(size);await page.goto('/#/project/commerce-02/process');await settle(page);
    const bounds=(await page.getByRole('dialog').boundingBox())!;
    expect(bounds.x).toBeGreaterThanOrEqual(148);expect(bounds.y).toBeGreaterThanOrEqual(39);
    expect(bounds.width).toBeGreaterThan(size.width*.8);expect(bounds.height).toBeGreaterThan(size.height*.85);
    expect(size.width-bounds.x-bounds.width).toBeGreaterThanOrEqual(34);expect(size.height-bounds.y-bounds.height).toBeGreaterThanOrEqual(39);
    expect(await page.locator('.text-block p').first().evaluate(n=>parseFloat(getComputedStyle(n).fontSize))).toBeGreaterThanOrEqual(16);
    expect(await page.locator('.project-tabs a').first().evaluate(n=>parseFloat(getComputedStyle(n).fontSize))).toBeGreaterThanOrEqual(14);
    expect(await page.locator('.window-page').evaluate(n=>Number(getComputedStyle(n).zoom))).toBe(1);
    await expect(page.getByRole('link',{name:'Profile 열기',exact:true})).toBeInViewport();
  }
  await page.goto('/#/contact');await settle(page);await expect(page.getByRole('link',{name:'Instagram · SAVE SLOT'})).toHaveAttribute('href','https://www.instagram.com/saveslot0_0/');await expect(page.getByText('채널 등록 예정')).toHaveCount(0);
  await page.goto('/#/process');await settle(page);await expect(page.getByRole('heading',{name:'무료 멀티게임 모음.zip'})).toBeVisible();
  const steps=page.locator('.process-step');
  await expect(steps).toHaveCount(3);
  for(const step of await steps.all())await expect(step).toBeInViewport({ratio:1});
  await expect(steps.nth(1).locator('img')).toHaveAttribute('src',/saveslot-process-v01\/final-poster\.jpg$/);
  await expect(page.getByRole('link',{name:'분리한 오버레이 보기 ↗'})).toHaveAttribute('href',/saveslot-process-v01\/figma-overlay\.png$/);
  const video=page.locator('.saveslot-process video');
  await expect(video).toBeInViewport({ratio:.99});
  await video.evaluate((n:HTMLVideoElement)=>{n.muted=true;return n.play()});
  await expect.poll(()=>video.evaluate((n:HTMLVideoElement)=>n.duration)).toBeGreaterThan(5);
  await expect.poll(()=>video.evaluate((n:HTMLVideoElement)=>n.currentTime)).toBeGreaterThan(.1);
  await video.evaluate((n:HTMLVideoElement)=>n.pause());
  await page.setViewportSize({width:320,height:568});
  for(const label of ['정보 확인','캐러셀 편집','합성·검수']){
    await page.getByRole('button',{name:label,exact:true}).click();
    expect(await page.locator('.window-scroll').evaluate(n=>n.scrollHeight-n.clientHeight)).toBeLessThanOrEqual(1);
  }
  await page.goto('/#/last-rescue');await settle(page);await expect(page.getByTitle('LAST RESCUE 게임 실행 화면')).toHaveAttribute('src',/\/play$/);await expect(page.getByText('게임 빌드 등록 예정')).toHaveCount(0);
  const credits=await page.request.get('/media/last-rescue-v01/credits.html');expect(credits.ok()).toBe(true);expect(await credits.text()).toContain('AGPL-3.0');expect(await credits.text()).toContain('SpriteCollab');
});

test('game is embedded without login, fits the window and survives its information panel',async({page})=>{
  test.setTimeout(90000);
  for(const size of [{width:1366,height:657},{width:1280,height:632},{width:390,height:844},{width:320,height:568}]){
    await page.setViewportSize(size);await page.goto('/#/last-rescue');await settle(page);
    const frame=page.getByTitle('LAST RESCUE 게임 실행 화면'),scroll=page.locator('.window-scroll');
    const bounds=(await frame.boundingBox())!,container=(await scroll.boundingBox())!;
    expect(bounds.y).toBeGreaterThanOrEqual(container.y);expect(bounds.y+bounds.height).toBeLessThanOrEqual(container.y+container.height+1);
    expect(await scroll.evaluate(n=>n.scrollHeight-n.clientHeight)).toBeLessThanOrEqual(1);expect(await scroll.evaluate(n=>n.scrollWidth-n.clientWidth)).toBeLessThanOrEqual(1);
    const game=page.frameLocator('iframe');await expect(game.getByRole('button',{name:'게임 시작',exact:true})).toBeEnabled({timeout:60000});await expect(game.locator('input[type=password]')).toHaveCount(0);
    await expect(page.locator('.game-loading')).toHaveCount(0);
    const original=await frame.evaluateHandle((n:HTMLIFrameElement)=>n.contentWindow);await page.getByRole('button',{name:'프로젝트 정보',exact:true}).click();await expect(page.getByRole('heading',{name:'조작법',exact:true})).toBeVisible();await expect(page.getByRole('link',{name:'출처·라이선스 보기 ↗'})).toBeVisible();
    await page.getByRole('button',{name:'게임으로 돌아가기',exact:true}).click();expect(await frame.evaluate((n:HTMLIFrameElement,previous)=>n.contentWindow===previous,original)).toBe(true);await original.dispose();await expect(game.getByRole('button',{name:'게임 시작',exact:true})).toBeVisible();
  }
  const game=page.frameLocator('iframe');
  await game.getByRole('button',{name:'게임 시작',exact:true}).click();
  await expect(game.locator('#village-screen')).toHaveClass(/\bactive\b/,{timeout:20000});
  await expect(game.locator('#coop-lobby')).toBeHidden();
  await expect(game.locator('#coop-tutorial')).toBeHidden();
});
