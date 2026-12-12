// Run with Playwright installed and network access to YouTube.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn,execFileSync}=require('node:child_process');
const {mkdtempSync,rmSync}=require('node:fs');
const {tmpdir}=require('node:os');
const {join}=require('node:path');
const {randomBytes}=require('node:crypto');
const {once}=require('node:events');

(async()=>{
  const dir=mkdtempSync(join(tmpdir(),'lf-channel-test-'));
  const password=randomBytes(22).toString('hex');
  const env={...process.env,VIDEO_DATA_DIR:dir,PORT:'0',HOST:'127.0.0.1',LF_ACCOUNT_PASSWORD:password};
  let server,browser;
  try {
    execFileSync(process.execPath,['scripts/create-account.mjs','teacher','teacher@example.test','Giảng viên kiểm thử'],{env});
    server=spawn(process.execPath,['server.js'],{env,stdio:['ignore','pipe','inherit']});
    const [line]=await once(server.stdout,'data');
    const base=line.toString().trim().split(' ').at(-1);
    browser=await chromium.launch();
    const teacher=await browser.newContext(), student=await browser.newContext();
    const t=await teacher.newPage(), s=await student.newPage();
    await t.goto(base+'/?login=1');
    await t.locator('#editor [name=email]').fill('teacher@example.test');
    await t.locator('#editor [name=password]').fill(password);
    await t.locator('#editor [type=submit]').click();
    await t.waitForURL('**/teacher-dashboard.html');
    await s.goto(base+'/pages/register.html');
    await s.locator('[name=name]').fill('Sinh viên kiểm thử');
    await s.locator('[name=email]').fill('student@example.test');
    await s.locator('[name=password]').fill(password);
    await s.locator('[name=terms]').check();
    await s.locator('#register-form button').click();
    await s.waitForURL('**/student-dashboard.html');
    await t.goto(base+'/pages/teacher-vocab-manage.html?tab=vocabSets');
    await t.locator('#create').click();
    await t.locator('[name=title]').fill('Campus test deck');
    await t.locator('#editor [type=submit]').click();
    await t.getByText('Campus test deck',{exact:true}).first().waitFor();
    await t.goto(base+'/pages/teacher-assignment.html');
    await t.locator('#create-assignment').click();
    await t.locator('[name=title]').fill('Campus writing test');
    await t.locator('#editor [name=description]').fill('Write about your campus and library.');
    await t.locator('[name=dueAt]').fill('2027-12-20T18:00');
    await t.locator('input[name^="student-"]').first().check();
    await t.locator('#editor [type=submit]').click();
    await t.getByRole('heading',{name:'Campus writing test'}).waitFor();
    await s.goto(base+'/pages/student-submission.html');
    await s.locator('[data-assignment]').first().click();
    await s.locator('[name=text]').fill('I study English in the campus library every afternoon with my friends.');
    await s.locator('#submission-form [type=submit]').click();
    await s.getByRole('button',{name:'Cập nhật bài nộp',exact:true}).waitFor();
    await t.goto(base+'/pages/teacher-grading.html');
    await t.locator('[data-submission]').first().click();
    await t.locator('[name=score]').fill('8.5');
    await t.locator('[name=feedback]').fill('Good work. Please add more examples next time.');
    await t.locator('#grading-form [type=submit]').click();
    await t.locator('#grade-list .badge').filter({hasText:'Đã chấm'}).waitFor();
    await s.reload();
    await s.locator('[data-assignment]').first().click();
    await s.getByText('Điểm chính thức: 8.5/10',{exact:true}).waitFor();
    assert.ok(await s.getByText('Good work. Please add more examples next time.',{exact:true}).isVisible());
    console.log('PASS two browser profiles: create deck, assign, submit, grade, read feedback');
  } finally {
    if(browser) await browser.close();
    if(server && server.exitCode===null) { const stopped=once(server,'exit'); server.kill(); await stopped; }
    rmSync(dir,{recursive:true,force:true});
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
