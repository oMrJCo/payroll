const KEY="payrollEasyV2";
const weekdays=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"];
const DEFAULT_LEAVE_TYPES=[{"id": "lt-sick", "name": "ลาป่วย", "category": "leave", "unit": "day", "quotaEnabled": true, "quota": 30, "deductionMethod": "none", "fixedAmount": 0, "hoursPerDay": 8, "overQuotaMethod": "salary_div_30", "active": true}, {"id": "lt-personal", "name": "ลากิจ", "category": "leave", "unit": "day", "quotaEnabled": true, "quota": 3, "deductionMethod": "none", "fixedAmount": 0, "hoursPerDay": 8, "overQuotaMethod": "salary_div_30", "active": true}, {"id": "lt-vacation", "name": "ลาพักร้อน", "category": "leave", "unit": "day", "quotaEnabled": true, "quota": 6, "deductionMethod": "none", "fixedAmount": 0, "hoursPerDay": 8, "overQuotaMethod": "salary_div_30", "active": true}, {"id": "lt-unpaid", "name": "ลาไม่รับค่าจ้าง", "category": "leave", "unit": "day", "quotaEnabled": false, "quota": 0, "deductionMethod": "salary_div_30", "fixedAmount": 0, "hoursPerDay": 8, "overQuotaMethod": "same", "active": true}, {"id": "lt-absent", "name": "ขาดงาน", "category": "absent", "unit": "day", "quotaEnabled": false, "quota": 0, "deductionMethod": "salary_div_30", "fixedAmount": 0, "hoursPerDay": 8, "overQuotaMethod": "same", "active": true}, {"id": "lt-late", "name": "มาสาย", "category": "late", "unit": "minute", "quotaEnabled": false, "quota": 0, "deductionMethod": "hourly", "fixedAmount": 0, "hoursPerDay": 8, "overQuotaMethod": "same", "active": true}, {"id": "lt-early", "name": "กลับก่อน", "category": "early", "unit": "minute", "quotaEnabled": false, "quota": 0, "deductionMethod": "hourly", "fixedAmount": 0, "hoursPerDay": 8, "overQuotaMethod": "same", "active": true}];
const legacyLeaveMap={sick:"lt-sick",personal:"lt-personal",vacation:"lt-vacation",unpaid:"lt-unpaid",absent:"lt-absent",late:"lt-late",early:"lt-early"};
const DEFAULT_HOLIDAYS_2026=[{"id": "th2026-1", "date": "2026-01-01", "name": "วันขึ้นปีใหม่", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-2", "date": "2026-01-02", "name": "วันหยุดพิเศษช่วงปีใหม่", "type": "special", "active": true, "source": "default"}, {"id": "th2026-3", "date": "2026-03-03", "name": "วันมาฆบูชา", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-4", "date": "2026-04-06", "name": "วันจักรี", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-5", "date": "2026-04-13", "name": "วันสงกรานต์", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-6", "date": "2026-04-14", "name": "วันสงกรานต์", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-7", "date": "2026-04-15", "name": "วันสงกรานต์", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-8", "date": "2026-05-01", "name": "วันแรงงานแห่งชาติ", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-9", "date": "2026-05-04", "name": "วันฉัตรมงคล", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-10", "date": "2026-06-01", "name": "วันหยุดชดเชยวันวิสาขบูชา", "type": "substitute", "active": true, "source": "default"}, {"id": "th2026-11", "date": "2026-06-03", "name": "วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าฯ พระบรมราชินี", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-12", "date": "2026-07-28", "name": "วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระเจ้าอยู่หัว", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-13", "date": "2026-07-29", "name": "วันอาสาฬหบูชา", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-14", "date": "2026-07-30", "name": "วันเข้าพรรษา", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-15", "date": "2026-08-12", "name": "วันแม่แห่งชาติ", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-16", "date": "2026-10-13", "name": "วันนวมินทรมหาราช", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-17", "date": "2026-10-23", "name": "วันปิยมหาราช", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-18", "date": "2026-12-05", "name": "วันพ่อแห่งชาติ", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-19", "date": "2026-12-07", "name": "วันหยุดชดเชยวันพ่อแห่งชาติ", "type": "substitute", "active": true, "source": "default"}, {"id": "th2026-20", "date": "2026-12-10", "name": "วันรัฐธรรมนูญ", "type": "standard", "active": true, "source": "default"}, {"id": "th2026-21", "date": "2026-12-31", "name": "วันสิ้นปี", "type": "standard", "active": true, "source": "default"}];
const DEFAULT_EARNING_TYPES=[{"id": "earn-attendance", "name": "เบี้ยขยัน", "mode": "attendance_bonus", "defaultAmount": 500, "active": true, "rules": {"noAbsent": true, "noLeave": true, "noLate": false, "noEarly": false}}, {"id": "earn-food", "name": "ค่าอาหาร", "mode": "fixed", "defaultAmount": 0, "active": true, "rules": {}}, {"id": "earn-travel", "name": "ค่าเดินทาง", "mode": "fixed", "defaultAmount": 0, "active": true, "rules": {}}, {"id": "earn-bonus", "name": "โบนัส", "mode": "manual", "defaultAmount": 0, "active": true, "rules": {}}];
const defaults={
  settings:{companyName:"บริษัทของฉัน",workStart:"09:00",workEnd:"18:00",breakMinutes:60,lateGrace:5,otGrace:0,moneyRounding:"nearest"},
  employees:[],shifts:[],attendance:[],leaveRecords:[],leaveTypes:structuredClone(DEFAULT_LEAVE_TYPES),earningTypes:structuredClone(DEFAULT_EARNING_TYPES),commissions:[],publicHolidays:structuredClone(DEFAULT_HOLIDAYS_2026)
};
let state=load(),selectedEmployeeId=null,editingHolidays=[];

function load(){
  try{
    const parsed=JSON.parse(localStorage.getItem(KEY)||"{}");
    const merged={...structuredClone(defaults),...parsed};
    merged.settings={...structuredClone(defaults.settings),...(parsed.settings||{})};
    if(!Array.isArray(merged.publicHolidays)||merged.publicHolidays.length===0){
      merged.publicHolidays=structuredClone(DEFAULT_HOLIDAYS_2026);
    }
    if(!Array.isArray(merged.leaveTypes)||merged.leaveTypes.length===0){
      merged.leaveTypes=structuredClone(DEFAULT_LEAVE_TYPES);
    }
    if(!Array.isArray(merged.earningTypes)||merged.earningTypes.length===0){
      merged.earningTypes=structuredClone(DEFAULT_EARNING_TYPES);
    }
    merged.employees=(merged.employees||[]).map(emp=>({
      ...emp,
      earningAssignments:Array.isArray(emp.earningAssignments)?emp.earningAssignments:[]
    }));
    merged.leaveRecords=(merged.leaveRecords||[]).map(r=>{
      const mappedId=r.typeId||legacyLeaveMap[r.type]||r.type;
      const type=merged.leaveTypes.find(t=>t.id===mappedId);
      return{
        ...r,
        typeId:mappedId,
        typeNameSnapshot:r.typeNameSnapshot||type?.name||r.type||"รายการ",
        categorySnapshot:r.categorySnapshot||type?.category||r.type||"other"
      };
    });
    return merged;
  }catch{return structuredClone(defaults)}
}
function save(){localStorage.setItem(KEY,JSON.stringify(state))}
function uid(){return crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random()}
function n(v){v=Number(v);return Number.isFinite(v)?v:0}
function roundMoneyValue(value,mode=state?.settings?.moneyRounding||"nearest"){
  const amount=n(value);
  if(mode==="none")return Math.round((amount+Number.EPSILON)*100)/100;
  if(mode==="ceil")return Math.ceil(amount);
  if(mode==="floor")return Math.floor(amount);
  if(mode==="nearest10")return Math.round(amount/10)*10;
  if(mode==="nearest100")return Math.round(amount/100)*100;
  return Math.round(amount);
}
function money(v){
  const mode=state?.settings?.moneyRounding||"nearest";
  const rounded=roundMoneyValue(v,mode);
  return new Intl.NumberFormat("th-TH",{
    style:"currency",currency:"THB",
    minimumFractionDigits:mode==="none"?2:0,
    maximumFractionDigits:mode==="none"?2:0
  }).format(rounded);
}
function month(){return document.getElementById("monthPicker").value}
function esc(v){return String(v??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[s]))}
function iso(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function fmt(d){
  if(!d)return"-";
  const parts=String(d).split("-");
  if(parts.length!==3)return d;
  return `${parts[2].padStart(2,"0")}/${parts[1].padStart(2,"0")}/${parts[0]}`;
}
function toast(t){let e=document.getElementById("toast");e.textContent=t;e.classList.remove("hidden");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.add("hidden"),2200)}
function mins(a,b){if(!a||!b)return 0;let[ah,am]=a.split(":").map(Number),[bh,bm]=b.split(":").map(Number);let x=(bh*60+bm)-(ah*60+am);return x<0?x+1440:x}
function attendanceCalc(r){
  if(!r.clockIn)return{work:0,ot:0,late:0,shift:null};
  const emp=state.employees.find(e=>e.id===r.employeeId);
  const shift=state.shifts.find(s=>s.id===r.shiftId)||state.shifts.find(s=>s.id===emp?.shiftId);
  const workStart=shift?.start||state.settings.workStart;
  const workEnd=shift?.end||state.settings.workEnd;
  const lateGrace=n(shift?.lateGrace??state.settings.lateGrace);
  const otGrace=n(shift?.otGrace??state.settings.otGrace);

  let breakMinutes=0;
  if(shift){
    if(shift.breakMode==="minutes") breakMinutes=n(shift.breakMinutes);
    if(shift.breakMode==="range") breakMinutes=Math.max(0,mins(shift.breakStart,shift.breakEnd));
  }else{
    breakMinutes=n(state.settings.breakMinutes);
  }

  const work=r.clockOut?Math.max(0,mins(r.clockIn,r.clockOut)-breakMinutes)/60:0;
  const outParts=(r.clockOut||"00:00").split(":").map(Number);
  const endParts=workEnd.split(":").map(Number);
  const inParts=r.clockIn.split(":").map(Number);
  const startParts=workStart.split(":").map(Number);
  const outMin=outParts[0]*60+outParts[1];
  const endMin=endParts[0]*60+endParts[1];
  const inMin=inParts[0]*60+inParts[1];
  const startMin=startParts[0]*60+startParts[1];
  const ot=r.clockOut&&outMin>endMin?Math.max(0,outMin-endMin-otGrace)/60:0;
  const late=Math.max(0,inMin-startMin-lateGrace);
  return{work,ot,late,shift};
}
function monthRows(arr,dateKey="date"){return arr.filter(x=>(x[dateKey]||x.month||"").startsWith(month()))}
function employeeCommission(empId){
  return roundMoneyValue(state.commissions.filter(c=>c.month===month()&&c.recipients.includes(empId))
    .reduce((s,c)=>s+(c.total/c.recipients.length),0))
}
function countOff(emp){
  let[y,m]=month().split("-").map(Number),last=new Date(y,m,0),c=0,custom=new Set((emp.holidays||[]).map(h=>h.date));
  for(let d=new Date(y,m-1,1);d<=last;d.setDate(d.getDate()+1))if((emp.offDays||[]).includes(d.getDay())||custom.has(iso(d)))c++;
  return c
}
function payroll(emp){
  const at=monthRows(state.attendance).filter(r=>r.employeeId===emp.id),days=new Set(at.map(r=>r.date)).size;
  const otHours=at.reduce((s,r)=>s+attendanceCalc(r).ot,0);
  const otPay=roundMoneyValue(otHours*n(emp.otRate));
  const leaveDed=roundMoneyValue(monthRows(state.leaveRecords).filter(r=>r.employeeId===emp.id).reduce((s,r)=>s+n(r.deduction),0));
  const commission=roundMoneyValue(employeeCommission(emp.id));
  const salary=roundMoneyValue(emp.salary);
  const legacyExtra=roundMoneyValue(emp.extra);
  const namedEarnings=employeeEarningLines(emp);
  const namedEarningsTotal=roundMoneyValue(namedEarnings.reduce((s,line)=>s+n(line.amount),0));
  const extra=roundMoneyValue(legacyExtra+namedEarningsTotal);
  const fixedDeduction=roundMoneyValue(emp.deduction);
  const net=roundMoneyValue(salary+otPay+extra+commission-fixedDeduction-leaveDed);
  return{
    emp,days,off:countOff(emp),otHours,otPay,commission,leaveDed,net,
    salary,legacyExtra,namedEarnings,namedEarningsTotal,extra,fixedDeduction,
    attendanceRequired:emp.attendanceRequired!==false
  }
}
function page(name){
  document.querySelectorAll(".page").forEach(x=>x.classList.remove("active"));
  document.querySelectorAll(".nav").forEach(x=>x.classList.remove("active"));
  document.getElementById(name+"Page").classList.add("active");
  document.querySelector(`.nav[data-page="${name}"]`)?.classList.add("active");
  const t={dashboard:"ภาพรวม",employees:"พนักงาน",shifts:"กะทำงาน",attendance:"เวลาเข้า-ออก",leave:"ลา / ขาด / มาสาย",leaveSettings:"ตั้งค่าประเภทลา",commission:"คอมมิชชั่น",earningSettings:"รายการเงินเพิ่ม",payslip:"สลิปเงินเดือน",payroll:"เงินเดือน",holidays:"วันหยุดนักขัตฤกษ์",settings:"ตั้งค่า"};
  document.getElementById("pageTitle").textContent=t[name];render()
}
function syncLateFromAttendance(){
  const previous=state.leaveRecords.filter(r=>r.source==="attendance_import"&&r.categorySnapshot==="late");
  state.leaveRecords=state.leaveRecords.filter(r=>!(r.source==="attendance_import"&&r.categorySnapshot==="late"));
  const type=state.leaveTypes.find(t=>t.id==="lt-late"&&t.category==="late"&&t.active!==false)||state.leaveTypes.find(t=>t.category==="late"&&t.active!==false);
  const seen=new Set();
  if(type)for(const r of [...state.attendance].sort((a,b)=>a.date.localeCompare(b.date))){
    const emp=state.employees.find(e=>e.id===r.employeeId);
    if(!emp||emp.attendanceRequired===false||!r.clockIn)continue;
    const key=r.employeeId+"-"+r.date;
    if(seen.has(key))continue;
    if(state.leaveRecords.some(x=>x.employeeId===r.employeeId&&x.date===r.date&&x.source!=="attendance_import"&&["late","leave","absent"].includes(x.categorySnapshot||getLeaveType(x.typeId)?.category)))continue;
    const late=attendanceCalc(r).late;
    if(!(late>0))continue;
    seen.add(key);
    const qty=type.unit==="minute"?late:type.unit==="hour"?late/60:type.unit==="day"?late/(60*(n(type.hoursPerDay)||8)):1;
    state.leaveRecords.push({id:"auto-late-"+key,employeeId:r.employeeId,date:r.date,typeId:type.id,typeNameSnapshot:type.name,categorySnapshot:"late",qty,deduction:calculateLeaveDeduction(emp,type,qty,r.date),note:"สร้างอัตโนมัติจากเวลาเข้างาน",source:"attendance_import",attendanceId:r.id});
  }
  const current=state.leaveRecords.filter(r=>r.source==="attendance_import"&&r.categorySnapshot==="late");
  if(JSON.stringify(previous)!==JSON.stringify(current))save();
}
function render(){
  syncLateFromAttendance();
  document.getElementById("periodText").textContent=new Date(month()+"-01T00:00:00").toLocaleDateString("th-TH",{month:"long",year:"numeric"});
  renderDashboard();renderEmployees();renderShifts();renderAttendance();renderLeave();renderLeaveSettings();renderCommission();renderEarningSettings();renderPayroll();renderPayslip();renderPublicHolidays();renderSettings();populateSelects()
}
function renderDashboard(){
  const rows=state.employees.map(payroll),leave=monthRows(state.leaveRecords),at=monthRows(state.attendance);
  document.getElementById("statEmployees").textContent=state.employees.length;
  document.getElementById("statLate").textContent=leave.filter(r=>(r.categorySnapshot||getLeaveType(r.typeId)?.category)==="late").length;
  document.getElementById("statLeave").textContent=leave.filter(r=>["leave","absent"].includes(r.categorySnapshot||getLeaveType(r.typeId)?.category)).length;
  document.getElementById("statCommission").textContent=money(state.commissions.filter(c=>c.month===month()).reduce((s,c)=>s+c.total,0));
  document.getElementById("statOt").textContent=money(rows.reduce((s,r)=>s+r.otPay,0));
  document.getElementById("statNet").textContent=money(rows.reduce((s,r)=>s+r.net,0));
  const b=document.getElementById("dashboardBody");
  b.innerHTML=rows.length?rows.map(r=>`<tr><td><b>${esc(r.emp.name)}</b><br><span class="muted">${esc(r.emp.code)} · ${r.emp.attendanceRequired===false?"ไม่ต้องลงเวลา":"ต้องลงเวลา"}</span></td><td>${money(r.salary)}</td><td>${money(r.otPay)}</td><td>${money(r.extra)}</td><td>${money(r.commission)}</td><td>${money(n(r.emp.deduction)+r.leaveDed)}</td><td class="net">${money(r.net)}</td></tr>`).join(""):`<tr><td colspan="7" class="empty">ยังไม่มีพนักงาน</td></tr>`
}

function getEarningType(id){
  return state.earningTypes.find(t=>t.id===id);
}
function renderEmployeeEarningAssignments(emp){
  const box=document.getElementById("employeeEarningAssignments");
  if(!box)return;
  const activeTypes=state.earningTypes.filter(t=>t.active!==false);
  box.innerHTML=activeTypes.length?activeTypes.map(type=>{
    const assigned=(emp.earningAssignments||[]).find(a=>a.typeId===type.id);
    const enabled=assigned?.enabled??false;
    const amount=assigned?.amount??n(type.defaultAmount);
    const auto=type.mode==="attendance_bonus";
    return `<div class="assignment-item" data-type-id="${type.id}">
      <label class="assignment-name">
        <input type="checkbox" ${enabled?"checked":""}>
        <span>${esc(type.name)}${auto?' <small class="muted">(อัตโนมัติ)</small>':""}</span>
      </label>
      <input type="number" min="0" step="0.01" value="${amount}" ${auto?"":" "} aria-label="จำนวนเงิน">
    </div>`;
  }).join(""):`<div class="muted">ยังไม่มีรายการเงินเพิ่มที่เปิดใช้งาน</div>`;
}
function earningModeName(mode){
  return mode==="attendance_bonus"?"เบี้ยขยันอัตโนมัติ":mode==="manual"?"กรอกยอดรายบุคคล":"ยอดคงที่รายบุคคล";
}
function attendanceBonusEvaluation(emp,type,monthValue){
  const monthAttendance=state.attendance.filter(r=>r.employeeId===emp.id&&r.date.startsWith(monthValue));
  const monthLeaves=state.leaveRecords.filter(r=>r.employeeId===emp.id&&r.date.startsWith(monthValue));
  const rules=type.rules||{};
  const reasons=[];

  const absentCount=monthLeaves.filter(r=>(r.categorySnapshot||getLeaveType(r.typeId)?.category)==="absent").length;
  const leaveCount=monthLeaves.filter(r=>(r.categorySnapshot||getLeaveType(r.typeId)?.category)==="leave").length;
  const lateCount=monthLeaves.filter(r=>(r.categorySnapshot||getLeaveType(r.typeId)?.category)==="late").length;
  const earlyCount=monthLeaves.filter(r=>(r.categorySnapshot||getLeaveType(r.typeId)?.category)==="early").length;

  if(rules.noAbsent&&absentCount>0)reasons.push(`ขาดงาน ${absentCount} วัน`);
  if(rules.noLeave&&leaveCount>0)reasons.push(`ลา ${leaveCount} รายการ`);
  if(rules.noLate&&lateCount>0)reasons.push(`มาสาย ${lateCount} ครั้ง`);
  if(rules.noEarly&&earlyCount>0)reasons.push(`กลับก่อน ${earlyCount} ครั้ง`);

  return{passed:reasons.length===0,reasons};
}
function employeeEarningLines(emp,monthValue=month()){
  return (emp.earningAssignments||[])
    .filter(a=>a.enabled)
    .map(a=>{
      const type=getEarningType(a.typeId);
      if(!type||type.active===false)return null;
      if(type.mode==="attendance_bonus"){
        const evaluation=attendanceBonusEvaluation(emp,type,monthValue);
        return{
          typeId:type.id,name:type.name,
          amount:evaluation.passed?roundMoneyValue(a.amount):0,
          automatic:true,passed:evaluation.passed,reasons:evaluation.reasons
        };
      }
      return{
        typeId:type.id,name:type.name,amount:roundMoneyValue(a.amount),
        automatic:false,passed:true,reasons:[]
      };
    }).filter(Boolean);
}
function employeeNamedEarningsTotal(emp,monthValue=month()){
  return roundMoneyValue(employeeEarningLines(emp,monthValue).reduce((s,line)=>s+n(line.amount),0));
}
function renderEarningSettings(){
  const list=document.getElementById("earningTypeList");if(!list)return;
  list.innerHTML=state.earningTypes.length?state.earningTypes.map(type=>`
    <button class="list-item ${type.id===window.selectedEarningTypeId?"active":""}" onclick="selectEarningType('${type.id}')">
      <b>${esc(type.name)}</b>
      <span>${earningModeName(type.mode)} · ${money(type.defaultAmount)}</span>
      <div class="shift-meta"><span>${type.active!==false?"เปิดใช้งาน":"ปิดใช้งาน"}</span></div>
    </button>`).join(""):`<div class="empty">ยังไม่มีรายการเงินเพิ่ม</div>`;

  const type=getEarningType(window.selectedEarningTypeId);
  earningTypeEmpty.classList.toggle("hidden",!!type);
  earningTypeForm.classList.toggle("hidden",!type);
  if(!type)return;

  earningTypeId.value=type.id;
  earningTypeName.value=type.name;
  earningTypeMode.value=type.mode;
  earningTypeActive.value=type.active!==false?"active":"inactive";
  earningDefaultAmount.value=n(type.defaultAmount);
  bonusNoAbsent.checked=!!type.rules?.noAbsent;
  bonusNoLeave.checked=!!type.rules?.noLeave;
  bonusNoLate.checked=!!type.rules?.noLate;
  bonusNoEarly.checked=!!type.rules?.noEarly;
  updateEarningTypeFields();
}
function selectEarningType(id){
  window.selectedEarningTypeId=id;
  renderEarningSettings();
}
function newEarningType(){
  const type={id:uid(),name:"รายการใหม่",mode:"manual",defaultAmount:0,active:true,rules:{}};
  state.earningTypes.push(type);
  window.selectedEarningTypeId=type.id;
  save();page("earningSettings");
}
function updateEarningTypeFields(){
  attendanceBonusRules.classList.toggle("hidden",earningTypeMode.value!=="attendance_bonus");
}

function renderEmployees(){
  const list=document.getElementById("employeeList");
  list.innerHTML=state.employees.length?state.employees.map(e=>`<button class="list-item ${e.id===selectedEmployeeId?"active":""}" onclick="selectEmployee('${e.id}')"><b>${esc(e.name)}</b><span>${esc(e.code)} · ${esc(e.position||"-")} · ${e.attendanceRequired===false?"ไม่ต้องลงเวลา":"ต้องลงเวลา"} · ${esc(state.shifts.find(s=>s.id===e.shiftId)?.name||"ยังไม่มีกะ")}</span></button>`).join(""):`<div class="empty">ยังไม่มีพนักงาน</div>`;
  const emp=state.employees.find(e=>e.id===selectedEmployeeId);
  document.getElementById("employeeEmpty").classList.toggle("hidden",!!emp);
  document.getElementById("employeeForm").classList.toggle("hidden",!emp);
  if(emp){
    employeeId.value=emp.id;employeeCode.value=emp.code;employeeName.value=emp.name;employeePosition.value=emp.position||"";
    employeeSalary.value=emp.salary;employeeOtRate.value=emp.otRate||0;employeeExtra.value=emp.extra||0;employeeDeduction.value=emp.deduction||0;employeeAttendanceRequired.value=emp.attendanceRequired===false?"not_required":"required";employeeShiftId.value=emp.shiftId||"";
    editingHolidays=structuredClone(emp.holidays||[]);renderWeekdays(emp.offDays||[]);renderHolidayList();renderEmployeeEarningAssignments(emp)
  }
}
function selectEmployee(id){selectedEmployeeId=id;renderEmployees()}
function newEmployee(){
  const e={id:uid(),code:`EMP${String(state.employees.length+1).padStart(3,"0")}`,name:"พนักงานใหม่",position:"",salary:0,otRate:0,extra:0,deduction:0,attendanceRequired:true,shiftId:"",offDays:[],holidays:[],earningAssignments:[]};
  state.employees.push(e);selectedEmployeeId=e.id;save();page("employees")
}
function renderWeekdays(selected){
  weekdayPicker.innerHTML=weekdays.map((w,i)=>`<label class="weekday ${selected.includes(i)?"selected":""}"><input type="checkbox" value="${i}" ${selected.includes(i)?"checked":""}>${w}</label>`).join("");
  weekdayPicker.querySelectorAll(".weekday").forEach(l=>l.onclick=()=>setTimeout(()=>l.classList.toggle("selected",l.querySelector("input").checked),0))
}
function renderHolidayList(){holidayList.innerHTML=editingHolidays.length?editingHolidays.map((h,i)=>`<span class="chip">${fmt(h.date)} ${esc(h.note||"")} <button type="button" onclick="removeHoliday(${i})">×</button></span>`).join(""):`<span class="muted">ยังไม่มีวันหยุดเพิ่มเติม</span>`}
function removeHoliday(i){editingHolidays.splice(i,1);renderHolidayList()}

function renderShifts(){
  const list=document.getElementById("shiftList");
  list.innerHTML=state.shifts.length?state.shifts.map(s=>{
    const count=state.employees.filter(e=>e.shiftId===s.id).length;
    const breakText=s.breakMode==="none"?"ไม่มีพัก":s.breakMode==="minutes"?`พัก ${n(s.breakMinutes)} นาที`:`พัก ${s.breakStart||"-"}-${s.breakEnd||"-"}`;
    return `<button class="list-item ${s.id===window.selectedShiftId?"active":""}" onclick="selectShift('${s.id}')">
      <b>${esc(s.name)}</b>
      <span>${s.start} - ${s.end}</span>
      <div class="shift-meta"><span>${breakText}</span><span>พนักงาน ${count} คน</span></div>
    </button>`;
  }).join(""):`<div class="empty">ยังไม่มีกะทำงาน</div>`;

  const shift=state.shifts.find(s=>s.id===window.selectedShiftId);
  shiftEmpty.classList.toggle("hidden",!!shift);
  shiftForm.classList.toggle("hidden",!shift);
  if(!shift)return;

  shiftId.value=shift.id;shiftName.value=shift.name;shiftStart.value=shift.start;shiftEnd.value=shift.end;
  shiftLateGrace.value=n(shift.lateGrace);shiftOtGrace.value=n(shift.otGrace);
  shiftBreakMode.value=shift.breakMode||"none";
  shiftBreakMinutes.value=n(shift.breakMinutes||60);
  shiftBreakStart.value=shift.breakStart||"";
  shiftBreakEnd.value=shift.breakEnd||"";
  updateBreakFields();

  shiftEmployees.innerHTML=state.employees.length?state.employees.map(e=>`
    <label class="recipient"><input type="checkbox" value="${e.id}" ${e.shiftId===shift.id?"checked":""}><span>${esc(e.name)}</span></label>
  `).join(""):`<div class="muted">ยังไม่มีพนักงาน</div>`;
}
function selectShift(id){window.selectedShiftId=id;renderShifts()}
function newShift(){
  const s={id:uid(),name:`กะ ${state.shifts.length+1}`,start:"09:00",end:"18:00",lateGrace:5,otGrace:0,breakMode:"minutes",breakMinutes:60,breakStart:"12:00",breakEnd:"13:00"};
  state.shifts.push(s);window.selectedShiftId=s.id;save();page("shifts")
}
function updateBreakFields(){
  const mode=shiftBreakMode.value;
  breakMinutesFields.classList.toggle("hidden",mode!=="minutes");
  breakRangeFields.classList.toggle("hidden",mode!=="range");
}


function publicHolidayOn(date){
  return state.publicHolidays.find(h=>h.date===date&&h.active!==false);
}
function attendanceStatus(record){
  const emp=state.employees.find(e=>e.id===record.employeeId);
  const hasIn=!!record.clockIn,hasOut=!!record.clockOut;

  if(hasIn&&hasOut)return{code:"work",label:"ทำงาน"};
  if(hasIn!==hasOut)return{code:"incomplete",label:"ข้อมูลเวลาไม่ครบ"};
  if(!emp)return{code:"incomplete",label:"ไม่พบพนักงาน"};

  // รายการที่ผู้ใช้บันทึกเองมีลำดับสูงกว่าขาดงานอัตโนมัติ
  const manualRecord=state.leaveRecords.find(r=>
    r.employeeId===record.employeeId &&
    r.date===record.date &&
    r.source!=="attendance_import"
  );
  if(manualRecord){
    const type=getLeaveType(manualRecord.typeId);
    const category=manualRecord.categorySnapshot||type?.category||"leave";
    const label=manualRecord.typeNameSnapshot||type?.name||"ลา";
    const code=category==="late"||category==="early"?"incomplete":"leave";
    return{
      code,
      label,
      detail:manualRecord.note||"",
      leaveRecordId:manualRecord.id
    };
  }

  const date=new Date(record.date+"T00:00:00");
  const personal=(emp.holidays||[]).find(h=>h.date===record.date);
  if(personal)return{code:"off",label:personal.note||"วันหยุดเฉพาะบุคคล"};
  if((emp.offDays||[]).includes(date.getDay()))return{code:"off",label:"วันหยุดประจำ"};

  const ph=publicHolidayOn(record.date);
  if(ph)return{code:"holiday",label:"วันหยุดนักขัตฤกษ์",detail:ph.name};

  return{code:"absent",label:"ขาดงาน"};
}
function syncAbsenceFromAttendance(){
  // เก็บรายการที่ผู้ใช้บันทึกเองไว้ แล้วสร้างขาดงานอัตโนมัติใหม่เฉพาะวันที่ไม่มีรายการแทน
  state.leaveRecords=state.leaveRecords.filter(r=>r.source!=="attendance_import");

  for(const r of state.attendance){
    const hasManualRecord=state.leaveRecords.some(item=>
      item.employeeId===r.employeeId &&
      item.date===r.date &&
      item.source!=="attendance_import"
    );
    if(hasManualRecord)continue;

    const st=attendanceStatus(r);
    if(st.code==="absent"){
      state.leaveRecords.push({
        id:uid(),employeeId:r.employeeId,date:r.date,typeId:"lt-absent",
        typeNameSnapshot:state.leaveTypes.find(t=>t.id==="lt-absent")?.name||"ขาดงาน",
        categorySnapshot:"absent",qty:1,deduction:calculateLeaveDeduction(
          state.employees.find(e=>e.id===r.employeeId),
          state.leaveTypes.find(t=>t.id==="lt-absent"),1,r.date
        ),note:"สร้างอัตโนมัติจากไฟล์เวลา",source:"attendance_import",attendanceId:r.id
      });
    }
  }
}
function holidayTypeName(type){
  return type==="special"?"วันหยุดพิเศษ":type==="substitute"?"วันหยุดชดเชย":"วันหยุดมาตรฐาน";
}
function renderPublicHolidays(){
  if(!document.getElementById("holidayYear"))return;

  const payrollYear=Number(month().slice(0,4))||new Date().getFullYear();
  const previousSelection=Number(holidayYear.value)||window.selectedHolidayYear||payrollYear;

  const dataYears=state.publicHolidays
    .map(h=>Number(h.date.slice(0,4)))
    .filter(y=>Number.isFinite(y));

  const years=[...new Set([payrollYear,...dataYears])]
    .filter(y=>y>=payrollYear)
    .sort((a,b)=>a-b);

  holidayYear.innerHTML=years.map(y=>`<option value="${y}">${y+543} (${y})</option>`).join("");

  const target=years.includes(previousSelection)?previousSelection:payrollYear;
  holidayYear.value=String(target);
  window.selectedHolidayYear=target;

  if(!holidayYear.dataset.bound){
    holidayYear.dataset.bound="1";
    holidayYear.onchange=()=>{
      window.selectedHolidayYear=Number(holidayYear.value);
      renderPublicHolidayTable();
    };
  }

  renderPublicHolidayTable();
}
function renderPublicHolidayTable(){
  const year=Number(holidayYear.value);
  const rows=state.publicHolidays.filter(h=>Number(h.date.slice(0,4))===year).sort((a,b)=>a.date.localeCompare(b.date));
  activeHolidayCount.textContent=rows.filter(h=>h.active!==false).length;
  inactiveHolidayCount.textContent=rows.filter(h=>h.active===false).length;
  publicHolidayBody.innerHTML=rows.length?rows.map(h=>`
    <tr>
      <td>${fmt(h.date)}</td>
      <td>${esc(h.name)}</td>
      <td>${holidayTypeName(h.type)}</td>
      <td><span class="status-badge ${h.active!==false?"status-work":"status-incomplete"}">${h.active!==false?"ใช้งาน":"ปิดใช้งาน"}</span></td>
      <td><div class="inline-edit">
        <button class="btn secondary" onclick="editPublicHoliday('${h.id}')">แก้ไข</button>
        <button class="btn ghost" onclick="togglePublicHoliday('${h.id}')">${h.active!==false?"ปิดใช้":"เปิดใช้"}</button>
        <button class="btn danger-outline" onclick="deletePublicHoliday('${h.id}')">ลบ</button>
      </div></td>
    </tr>`).join(""):`<tr><td colspan="5" class="empty">ยังไม่มีวันหยุดในปีนี้</td></tr>`;
}
function editPublicHoliday(id){
  const h=state.publicHolidays.find(x=>x.id===id);if(!h)return;
  const name=prompt("ชื่อวันหยุด",h.name);if(name===null)return;
  const date=prompt("วันที่รูปแบบ YYYY-MM-DD",h.date);if(date===null)return;
  if(!normalizeDate(date,"ymd"))return alert("วันที่ไม่ถูกต้อง");
  h.name=name.trim()||h.name;h.date=normalizeDate(date,"ymd");save();syncAbsenceFromAttendance();save();render();
}
function togglePublicHoliday(id){
  const h=state.publicHolidays.find(x=>x.id===id);if(!h)return;
  h.active=h.active===false;save();syncAbsenceFromAttendance();save();render();
}
function deletePublicHoliday(id){
  if(!confirm("ลบวันหยุดรายการนี้ใช่หรือไม่"))return;
  state.publicHolidays=state.publicHolidays.filter(h=>h.id!==id);save();syncAbsenceFromAttendance();save();render();
}

function renderAttendance(){
  const allMonthRows=monthRows(state.attendance).sort((a,b)=>b.date.localeCompare(a.date));

  // สร้างแท็บเฉพาะพนักงานที่มีข้อมูลในเดือนนี้
  const employeeIds=[...new Set(allMonthRows.map(r=>r.employeeId))];
  if(window.selectedAttendanceEmployee!=="all"&&!employeeIds.includes(window.selectedAttendanceEmployee)){
    window.selectedAttendanceEmployee="all";
  }
  if(!window.selectedAttendanceEmployee)window.selectedAttendanceEmployee="all";

  attendanceEmployeeTabs.innerHTML=`
    <button class="employee-tab ${window.selectedAttendanceEmployee==="all"?"active":""}" onclick="selectAttendanceEmployee('all')">
      ทั้งหมด <small>${allMonthRows.length}</small>
    </button>
    ${employeeIds.map(id=>{
      const emp=state.employees.find(e=>e.id===id);
      const count=allMonthRows.filter(r=>r.employeeId===id).length;
      return `<button class="employee-tab ${window.selectedAttendanceEmployee===id?"active":""}" onclick="selectAttendanceEmployee('${id}')">
        ${esc(emp?.code||"-")}<span class="employee-tab-name">${esc(emp?.name||"")}</span><small>${count}</small>
      </button>`;
    }).join("")}
  `;

  let rows=window.selectedAttendanceEmployee==="all"
    ? allMonthRows
    : allMonthRows.filter(r=>r.employeeId===window.selectedAttendanceEmployee);

  const filter=document.getElementById("attendanceStatusFilter")?.value||"all";
  if(filter!=="all")rows=rows.filter(r=>attendanceStatus(r).code===filter);

  const summarySource=window.selectedAttendanceEmployee==="all"
    ? allMonthRows
    : allMonthRows.filter(r=>r.employeeId===window.selectedAttendanceEmployee);

  const counts={work:0,leave:0,off:0,holiday:0,absent:0,incomplete:0};
  summarySource.forEach(r=>{const code=attendanceStatus(r).code;counts[code]=(counts[code]||0)+1});

  const selectedEmp=state.employees.find(e=>e.id===window.selectedAttendanceEmployee);
  const prefix=selectedEmp?`${selectedEmp.code} ${selectedEmp.name} · `:"";
  attendanceCount.textContent=`${prefix}ทั้งหมด ${summarySource.length} วัน · ทำงาน ${counts.work} · ลา ${counts.leave} · วันหยุด ${counts.off+counts.holiday} · ขาด ${counts.absent}`;

  attendanceBody.innerHTML=rows.length?rows.map(r=>{
    const e=state.employees.find(x=>x.id===r.employeeId),c=attendanceCalc(r),st=attendanceStatus(r);
    const cls=st.code==="work"?"status-work":st.code==="leave"?"status-holiday":st.code==="holiday"?"status-holiday":st.code==="off"?"status-off":st.code==="absent"?"status-absent":"status-incomplete";
    const rowCls=st.code==="leave"||st.code==="holiday"?"attendance-row-holiday":st.code==="off"?"attendance-row-off":st.code==="absent"?"attendance-row-absent":"";
    const shift=state.shifts.find(s=>s.id===(r.shiftId||e?.shiftId));
    return`<tr class="${rowCls}">
      <td>${fmt(r.date)}</td>
      <td>${esc(e?.code||r.employeeCode)}</td>
      <td>${esc(e?.name||"-")}</td>
      <td>
        <span class="status-badge ${cls}">${esc(st.label)}</span>
        ${st.detail?`<span class="status-detail">${esc(st.detail)}</span>`:""}
      </td>
      <td>${esc(c.shift?.name||shift?.name||"-")}</td>
      <td>${r.clockIn||"-"}</td>
      <td>${r.clockOut||"-"}</td>
      <td>${c.work?c.work.toFixed(2):"-"}</td>
      <td>${c.ot?c.ot.toFixed(2):"-"}</td>
      <td>${c.late?`${c.late} นาที`:"-"}</td>
      <td><button class="btn danger-outline" onclick="deleteAttendance('${r.id}')">ลบ</button></td>
    </tr>`;
  }).join(""):`<tr><td colspan="11" class="empty">ไม่มีรายการตามพนักงานหรือสถานะที่เลือก</td></tr>`
}
function selectAttendanceEmployee(employeeId){
  window.selectedAttendanceEmployee=employeeId;
  renderAttendance();
}

function getLeaveType(id){
  return state.leaveTypes.find(t=>t.id===id);
}
function leaveUnitName(unit){
  return unit==="minute"?"นาที":unit==="hour"?"ชั่วโมง":unit==="time"?"ครั้ง":"วัน";
}
function leaveCategoryName(category){
  return category==="absent"?"ขาดงาน":category==="late"?"มาสาย":category==="early"?"กลับก่อน":category==="other"?"อื่น ๆ":"การลา";
}
function leaveMethodName(method,type){
  if(method==="fixed")return `คงที่ ${money(type?.fixedAmount||0)} / ${leaveUnitName(type?.unit)}`;
  if(method==="salary_div_30")return "เงินเดือน ÷ 30";
  if(method==="salary_div_workdays")return "เงินเดือน ÷ วันทำงานของเดือน";
  if(method==="hourly")return "ค่าแรงรายชั่วโมง";
  return "ไม่หักเงิน";
}
function scheduledWorkdaysForMonth(emp,dateString){
  const [y,m]=dateString.split("-").map(Number);
  const last=new Date(y,m,0);
  const custom=new Set((emp?.holidays||[]).map(h=>h.date));
  let count=0;
  for(let d=new Date(y,m-1,1);d<=last;d.setDate(d.getDate()+1)){
    const date=iso(d);
    if((emp?.offDays||[]).includes(d.getDay()))continue;
    if(custom.has(date))continue;
    if(publicHolidayOn(date))continue;
    count++;
  }
  return Math.max(1,count);
}
function baseDeductionForMethod(emp,type,qty,dateString,method){
  if(!emp||!type)return 0;
  const salary=n(emp.salary),amount=n(qty);
  if(method==="fixed")return n(type.fixedAmount)*amount;
  if(method==="salary_div_30")return (salary/30)*amount;
  if(method==="salary_div_workdays")return (salary/scheduledWorkdaysForMonth(emp,dateString))*amount;
  if(method==="hourly"){
    const hourly=(salary/30)/Math.max(1,n(type.hoursPerDay)||8);
    if(type.unit==="minute")return hourly*(amount/60);
    if(type.unit==="day")return hourly*(n(type.hoursPerDay)||8)*amount;
    return hourly*amount;
  }
  return 0;
}
function leaveUsedInYear(employeeId,typeId,year,excludeRecordId=""){
  return state.leaveRecords
    .filter(r=>r.employeeId===employeeId&&r.typeId===typeId&&r.id!==excludeRecordId&&String(r.date||"").startsWith(String(year)))
    .reduce((s,r)=>s+n(r.qty),0);
}
function calculateLeaveDeduction(emp,type,qty,dateString){
  if(!emp||!type)return 0;
  const amount=n(qty);
  if(!type.quotaEnabled)return baseDeductionForMethod(emp,type,amount,dateString,type.deductionMethod);
  const year=Number(String(dateString).slice(0,4));
  const used=leaveUsedInYear(emp.id,type.id,year);
  const available=Math.max(0,n(type.quota)-used);
  const within=Math.min(amount,available);
  const excess=Math.max(0,amount-available);
  const withinDeduction=baseDeductionForMethod(emp,type,within,dateString,type.deductionMethod);
  const overMethod=type.overQuotaMethod==="same"?type.deductionMethod:type.overQuotaMethod;
  const excessDeduction=baseDeductionForMethod(emp,type,excess,dateString,overMethod);
  return roundMoneyValue(withinDeduction+excessDeduction);
}
function updateLeaveEntryPreview(){
  const emp=state.employees.find(e=>e.id===leaveEmployee.value);
  const type=getLeaveType(document.getElementById("leaveType")?.value||"");
  const qty=n(leaveQty.value);
  const date=leaveDate.value||`${month()}-01`;
  leaveWarning.classList.add("hidden");
  if(!type){
    leaveDeduction.value="0";
    leaveQuotaTotal.textContent=leaveQuotaUsed.textContent=leaveQuotaRemaining.textContent="-";
    leaveDeductionMethodText.textContent="-";
    return;
  }
  const unit=leaveUnitName(type.unit);
  leaveQtyLabel.textContent=`จำนวน${unit}`;
  leaveQty.step=type.unit==="minute"?"1":type.unit==="hour"?"0.5":type.unit==="time"?"1":"0.5";
  leaveDeductionMethodText.textContent=leaveMethodName(type.deductionMethod,type);
  const deduction=calculateLeaveDeduction(emp,type,qty,date);
  leaveDeduction.value=deduction.toFixed(2);
  if(type.quotaEnabled&&emp){
    const year=Number(date.slice(0,4));
    const used=leaveUsedInYear(emp.id,type.id,year);
    const remaining=n(type.quota)-used-qty;
    leaveQuotaTotal.textContent=`${n(type.quota)} ${unit}`;
    leaveQuotaUsed.textContent=`${used} ${unit}`;
    leaveQuotaRemaining.textContent=`${Math.max(0,remaining)} ${unit}`;
    if(remaining<0){
      leaveWarning.innerHTML=`<b>เกินโควต้า ${Math.abs(remaining)} ${unit}</b><div>ส่วนที่เกินจะใช้กติกา “${type.overQuotaMethod==="salary_div_30"?"หักเงินเดือน ÷ 30":type.overQuotaMethod==="none"?"ไม่หักเงิน":"ใช้วิธีหักเงินเดิม"}”</div>`;
      leaveWarning.classList.remove("hidden");
    }
  }else{
    leaveQuotaTotal.textContent="ไม่จำกัด";
    leaveQuotaUsed.textContent="-";
    leaveQuotaRemaining.textContent="-";
  }
}
function renderLeaveSettings(){
  const list=document.getElementById("leaveTypeList");
  if(!list)return;
  list.innerHTML=state.leaveTypes.length?state.leaveTypes.map(t=>`
    <button class="list-item ${t.id===window.selectedLeaveTypeId?"active":""}" onclick="selectLeaveType('${t.id}')">
      <b>${esc(t.name)}</b>
      <span>${leaveCategoryName(t.category)} · ${leaveUnitName(t.unit)} · ${t.quotaEnabled?`โควต้า ${n(t.quota)}`:"ไม่จำกัด"}</span>
      <div class="shift-meta"><span>${leaveMethodName(t.deductionMethod,t)}</span><span class="type-status ${t.active!==false?"type-active":"type-inactive"}">${t.active!==false?"เปิดใช้":"ปิดใช้"}</span></div>
    </button>`).join(""):`<div class="empty">ยังไม่มีประเภท</div>`;

  const type=getLeaveType(window.selectedLeaveTypeId);
  leaveTypeEmpty.classList.toggle("hidden",!!type);
  leaveTypeForm.classList.toggle("hidden",!type);
  if(!type)return;
  leaveTypeId.value=type.id;
  leaveTypeName.value=type.name;
  leaveTypeCategory.value=type.category;
  leaveTypeUnit.value=type.unit;
  leaveTypeActive.value=type.active!==false?"active":"inactive";
  leaveQuotaEnabled.value=type.quotaEnabled?"yes":"no";
  leaveQuotaAmount.value=n(type.quota);
  leaveDeductionMethod.value=type.deductionMethod||"none";
  leaveFixedAmount.value=n(type.fixedAmount);
  leaveHoursPerDay.value=n(type.hoursPerDay)||8;
  leaveOverQuotaMethod.value=type.overQuotaMethod||"same";
  updateLeaveTypeFields();
}
function selectLeaveType(id){
  window.selectedLeaveTypeId=id;
  renderLeaveSettings();
}
function newLeaveType(){
  const type={
    id:uid(),name:"ประเภทใหม่",category:"leave",unit:"day",quotaEnabled:false,quota:0,
    deductionMethod:"none",fixedAmount:0,hoursPerDay:8,overQuotaMethod:"same",active:true
  };
  state.leaveTypes.push(type);
  window.selectedLeaveTypeId=type.id;
  save();page("leaveSettings");
}
function updateLeaveTypeFields(){
  leaveQuotaAmountWrap.classList.toggle("hidden",leaveQuotaEnabled.value!=="yes");
  leaveFixedAmountWrap.classList.toggle("hidden",leaveDeductionMethod.value!=="fixed");
  leaveHoursPerDayWrap.classList.toggle("hidden",leaveDeductionMethod.value!=="hourly");
}

function renderLeave(){
  const rows=monthRows(state.leaveRecords).sort((a,b)=>b.date.localeCompare(a.date));
  sumLeaveCount.textContent=rows.filter(r=>(r.categorySnapshot||getLeaveType(r.typeId)?.category)==="leave").length;
  sumAbsentCount.textContent=rows.filter(r=>(r.categorySnapshot||getLeaveType(r.typeId)?.category)==="absent").length;
  sumLateCount.textContent=rows.filter(r=>(r.categorySnapshot||getLeaveType(r.typeId)?.category)==="late").length;
  sumLeaveDeduction.textContent=money(rows.reduce((s,r)=>s+n(r.deduction),0));
  leaveBody.innerHTML=rows.length?rows.map(r=>{
    const e=state.employees.find(x=>x.id===r.employeeId);
    const type=getLeaveType(r.typeId);
    const name=r.typeNameSnapshot||type?.name||"รายการ";
    const unit=leaveUnitName(type?.unit||"day");
    return`<tr>
      <td>${fmt(r.date)}</td><td>${esc(e?.name||"-")}</td><td>${esc(name)}</td>
      <td>${r.qty} ${unit}</td><td>${money(r.deduction)}</td><td>${esc(r.note||"")}</td>
      <td>${r.source==="attendance_import"&&r.categorySnapshot==="late"?"อัตโนมัติ":`<button class="btn danger-outline" onclick="deleteLeave('${r.id}')">ลบ</button>`}</td>
    </tr>`;
  }).join(""):`<tr><td colspan="7" class="empty">ยังไม่มีรายการ</td></tr>`;
  updateLeaveEntryPreview();
}
function commissionTotalInput(){
  return commissionType.value==="pool"?n(commissionAmount.value):n(commissionProfit.value)*n(commissionPercent.value)/100
}
function selectedRecipients(){return [...document.querySelectorAll("#commissionRecipients input:checked")].map(x=>x.value)}
function updateCommissionPreview(){
  const total=commissionTotalInput(),count=selectedRecipients().length;commissionTotalPreview.textContent=money(total);commissionRecipientCount.textContent=count;commissionPerPerson.textContent=money(count?roundMoneyValue(total/count):0)
}
function renderCommission(){
  commissionRecipients.innerHTML=state.employees.length?state.employees.map(e=>`<label class="recipient"><input type="checkbox" value="${e.id}"><span>${esc(e.name)}</span></label>`).join(""):`<div class="muted">ยังไม่มีพนักงาน</div>`;
  commissionRecipients.querySelectorAll("input").forEach(x=>x.onchange=updateCommissionPreview);updateCommissionPreview();
  const rows=state.commissions.filter(c=>c.month===month());
  commissionCount.textContent=rows.length;commissionTotal.textContent=money(rows.reduce((s,c)=>s+c.total,0));
  commissionBody.innerHTML=rows.length?rows.map(c=>`<tr><td>${esc(c.name)}</td><td>${c.type==="pool"?"คอมรวม":"คอมจากกำไร"}</td><td>${esc(c.source||"-")}</td><td>${money(c.total)}</td><td>${c.recipients.length}</td><td>${money(c.total/c.recipients.length)}</td><td><button class="btn danger-outline" onclick="deleteCommission('${c.id}')">ลบ</button></td></tr>`).join(""):`<tr><td colspan="7" class="empty">ยังไม่มีคอมมิชชั่น</td></tr>`
}
function renderPayroll(){
  const rows=state.employees.map(payroll);
  payrollBody.innerHTML=rows.length?rows.map(r=>`<tr><td><b>${esc(r.emp.name)}</b><br><span class="muted">${esc(r.emp.code)}</span></td><td>${r.attendanceRequired?"ต้องลงเวลา":"ไม่ต้องลงเวลา"}</td><td>${r.attendanceRequired?r.days:"-"}</td><td>${r.off}</td><td>${r.otHours.toFixed(2)}</td><td>${money(r.salary)}</td><td>${money(r.otPay)}</td><td>${money(r.extra)}</td><td>${money(r.commission)}</td><td>${money(r.fixedDeduction)}</td><td>${money(r.leaveDed)}</td><td class="net">${money(r.net)}</td></tr>`).join(""):`<tr><td colspan="12" class="empty">ยังไม่มีพนักงาน</td></tr>`
}

function renderPayslip(){
  const preview=document.getElementById("payslipPreview");if(!preview)return;
  const emp=state.employees.find(e=>e.id===payslipEmployee.value);
  if(!emp){
    preview.innerHTML=`<div class="empty-state">เลือกพนักงานเพื่อดูสลิป</div>`;
    return;
  }
  const p=payroll(emp);
  const period=new Date(`${month()}-01T00:00:00`).toLocaleDateString("th-TH",{month:"long",year:"numeric"});
  const earningLines=[
    {name:"เงินเดือนฐาน",amount:p.salary},
    ...(p.otPay?[{name:`ค่าล่วงเวลา (${p.otHours.toFixed(2)} ชม.)`,amount:p.otPay}]:[]),
    ...(p.legacyExtra?[{name:"เงินพิเศษเดิม",amount:p.legacyExtra}]:[]),
    ...p.namedEarnings.map(line=>({
      name:line.name+(line.automatic?(line.passed?" — ผ่านเงื่อนไข":` — ไม่ได้รับ (${line.reasons.join(", ")})`):""),
      amount:line.amount,
      className:line.automatic?(line.passed?"bonus-pass":"bonus-fail"):""
    })),
    ...(p.commission?[{name:"คอมมิชชั่น",amount:p.commission}]:[])
  ];
  const deductionLines=[
    ...(p.fixedDeduction?[{name:"รายการหักประจำ",amount:p.fixedDeduction}]:[]),
    ...(p.leaveDed?[{name:"หักลา / ขาด / มาสาย",amount:p.leaveDed}]:[])
  ];
  const gross=roundMoneyValue(earningLines.reduce((s,x)=>s+n(x.amount),0));
  const deductions=roundMoneyValue(deductionLines.reduce((s,x)=>s+n(x.amount),0));

  preview.innerHTML=`
    <div class="payslip-head">
      <h2>${esc(state.settings.companyName||"บริษัทของฉัน")}</h2>
      <div>สลิปเงินเดือน ประจำเดือน ${period}</div>
    </div>
    <div class="payslip-meta">
      <div><b>รหัสพนักงาน:</b> ${esc(emp.code)}</div>
      <div><b>ชื่อพนักงาน:</b> ${esc(emp.name)}</div>
      <div><b>ตำแหน่ง:</b> ${esc(emp.position||"-")}</div>
      <div><b>วันที่ออกสลิป:</b> ${fmt(iso(new Date()))}</div>
    </div>
    <div class="payslip-section">
      <h4>รายรับ</h4>
      ${earningLines.map(line=>`<div class="payslip-line ${line.className||""}"><span>${esc(line.name)}</span><strong>${money(line.amount)}</strong></div>`).join("")}
      <div class="payslip-line"><span><b>รวมรายรับ</b></span><strong>${money(gross)}</strong></div>
    </div>
    <div class="payslip-section">
      <h4>รายการหัก</h4>
      ${deductionLines.length?deductionLines.map(line=>`<div class="payslip-line"><span>${esc(line.name)}</span><strong>${money(line.amount)}</strong></div>`).join(""):`<div class="payslip-line"><span>ไม่มีรายการหัก</span><strong>${money(0)}</strong></div>`}
      <div class="payslip-line"><span><b>รวมรายการหัก</b></span><strong>${money(deductions)}</strong></div>
    </div>
    <div class="payslip-total"><span>เงินสุทธิ</span><strong>${money(p.net)}</strong></div>
    <div class="payslip-signatures">
      <div><div class="signature-line">ผู้จ่ายเงิน</div></div>
      <div><div class="signature-line">ผู้รับเงิน</div></div>
    </div>`;
}

function renderSettings(){companyName.value=state.settings.companyName;workStart.value=state.settings.workStart;workEnd.value=state.settings.workEnd;breakMinutes.value=state.settings.breakMinutes;lateGrace.value=state.settings.lateGrace;otGrace.value=state.settings.otGrace;moneyRounding.value=state.settings.moneyRounding||"nearest"}
function populateSelects(){
  const opts=`<option value="">เลือกพนักงาน</option>`+state.employees.map(e=>`<option value="${e.id}">${esc(e.code)} — ${esc(e.name)}</option>`).join("");
  manualEmployee.innerHTML=opts;leaveEmployee.innerHTML=opts;
  const leaveTypeSelect=document.getElementById("leaveType");
  const previousLeaveType=leaveTypeSelect?.value||window.selectedLeaveEntryType||"";
  if(leaveTypeSelect){
    leaveTypeSelect.innerHTML=state.leaveTypes.filter(t=>t.active!==false).map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join("");
    if([...leaveTypeSelect.options].some(o=>o.value===previousLeaveType)){
      leaveTypeSelect.value=previousLeaveType;
    }
    window.selectedLeaveEntryType=leaveTypeSelect.value;
  }
  const shiftOpts=`<option value="">ไม่ระบุกะ</option>`+state.shifts.map(s=>`<option value="${s.id}">${esc(s.name)} (${s.start}-${s.end})</option>`).join("");
  manualShift.innerHTML=shiftOpts;
  employeeShiftId.innerHTML=shiftOpts;
  if(document.getElementById("payslipEmployee")){
    const previousPayslip=payslipEmployee.value;
    payslipEmployee.innerHTML=`<option value="">เลือกพนักงาน</option>`+state.employees.map(e=>`<option value="${e.id}">${esc(e.code)} — ${esc(e.name)}</option>`).join("");
    if([...payslipEmployee.options].some(o=>o.value===previousPayslip))payslipEmployee.value=previousPayslip;
  }
}
function parseCsvLine(line,delimiter){
  const out=[];let current="",quoted=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){
      if(quoted&&line[i+1]==='"'){current+='"';i++}
      else quoted=!quoted;
    }else if(ch===delimiter&&!quoted){
      out.push(current.trim());current="";
    }else current+=ch;
  }
  out.push(current.trim());
  return out;
}
function csv(text){
  const cleaned=text.replace(/^\uFEFF/,"").trim();
  if(!cleaned)throw new Error("ไฟล์ว่าง");
  const lines=cleaned.split(/\r?\n/).filter(line=>line.trim()!=="");
  if(lines.length<2)throw new Error("ไฟล์ไม่มีรายการข้อมูล");
  const first=lines[0];
  const comma=(first.match(/,/g)||[]).length;
  const semi=(first.match(/;/g)||[]).length;
  const tab=(first.match(/\t/g)||[]).length;
  const delimiter=tab>comma&&tab>semi?"\t":semi>comma?";":",";
  const headers=parseCsvLine(lines[0],delimiter).map(x=>x.trim().toLowerCase().replace(/\s+/g,"_"));
  return lines.slice(1).map((line,rowIndex)=>{
    const values=parseCsvLine(line,delimiter);
    const obj={__row:rowIndex+2};
    headers.forEach((h,i)=>obj[h]=(values[i]||"").trim());
    return obj;
  });
}
function pickField(row,names){
  for(const name of names){
    if(row[name]!==undefined&&String(row[name]).trim()!=="")return String(row[name]).trim();
  }
  return "";
}
function normalizeDate(value,order="auto"){
  value=String(value||"").trim();
  if(!value)return "";

  if(/^\d{4}-\d{1,2}-\d{1,2}$/.test(value)){
    const [y,m,d]=value.split("-").map(Number);
    if(m<1||m>12||d<1||d>31)return "";
    return `${String(y).padStart(4,"0")}-${String(m).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
  }

  const match=value.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})$/);
  if(!match)return "";

  let a=Number(match[1]),b=Number(match[2]),y=Number(match[3]);
  if(y<100)y+=2000;

  let month,day;
  if(order==="mdy"){month=a;day=b}
  else if(order==="dmy"){day=a;month=b}
  else{
    if(a>12&&b<=12){day=a;month=b}
    else if(b>12&&a<=12){month=a;day=b}
    else{day=a;month=b}
  }

  if(month<1||month>12||day<1||day>31)return "";
  const check=new Date(y,month-1,day);
  if(check.getFullYear()!==y||check.getMonth()!==month-1||check.getDate()!==day)return "";
  return `${String(y).padStart(4,"0")}-${String(month).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
}
function detectDateOrder(values){
  let mdy=0,dmy=0;
  for(const raw of values){
    const m=String(raw||"").trim().match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})$/);
    if(!m)continue;
    const a=Number(m[1]),b=Number(m[2]);
    if(a<=12&&b>12)mdy++;
    if(a>12&&b<=12)dmy++;
  }
  if(mdy>dmy)return"mdy";
  if(dmy>mdy)return"dmy";
  return"dmy";
}
function normalizeTime(value){
  value=String(value||"").trim();
  if(!value)return "";
  const m=value.match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?$/i);
  if(!m)return "";
  let h=Number(m[1]),min=Number(m[2]);const ap=(m[3]||"").toUpperCase();
  if(ap==="PM"&&h<12)h+=12;
  if(ap==="AM"&&h===12)h=0;
  if(h>23||min>59)return "";
  return `${String(h).padStart(2,"0")}:${String(min).padStart(2,"0")}`;
}
function download(name,text,type="text/plain"){const a=document.createElement("a"),u=URL.createObjectURL(new Blob([text],{type}));a.href=u;a.download=name;a.click();URL.revokeObjectURL(u)}
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>page(b.dataset.page));document.querySelectorAll("[data-goto]").forEach(b=>b.onclick=()=>page(b.dataset.goto));
quickEmployeeBtn.onclick=addEmployeeBtn.onclick=newEmployee;
monthPicker.onchange=()=>{
  window.selectedHolidayYear=Number(month().slice(0,4));
  window.selectedAttendanceEmployee="all";
  render();
};
attendanceStatusFilter.onchange=renderAttendance;
manualEmployee.onchange=()=>{const e=state.employees.find(x=>x.id===manualEmployee.value);manualShift.value=e?.shiftId||""};
employeeForm.onsubmit=e=>{e.preventDefault();const emp=state.employees.find(x=>x.id===employeeId.value);if(!emp)return;
  if(state.employees.some(x=>x.code.toLowerCase()===employeeCode.value.trim().toLowerCase()&&x.id!==emp.id))return toast("รหัสพนักงานซ้ำ");
  Object.assign(emp,{code:employeeCode.value.trim(),name:employeeName.value.trim(),position:employeePosition.value.trim(),salary:n(employeeSalary.value),otRate:n(employeeOtRate.value),extra:n(employeeExtra.value),deduction:n(employeeDeduction.value),attendanceRequired:employeeAttendanceRequired.value==="required",shiftId:employeeShiftId.value,offDays:[...document.querySelectorAll("#weekdayPicker input:checked")].map(x=>n(x.value)),holidays:structuredClone(editingHolidays),
    earningAssignments:[...document.querySelectorAll("#employeeEarningAssignments .assignment-item")].map(row=>({
      typeId:row.dataset.typeId,
      enabled:row.querySelector('input[type="checkbox"]').checked,
      amount:n(row.querySelector('input[type="number"]').value)
    }))
  });
  save();render();toast("บันทึกพนักงานแล้ว")
};
deleteEmployeeBtn.onclick=()=>{if(!selectedEmployeeId||!confirm("ลบพนักงานคนนี้ใช่หรือไม่"))return;state.employees=state.employees.filter(e=>e.id!==selectedEmployeeId);state.attendance=state.attendance.filter(r=>r.employeeId!==selectedEmployeeId);state.leaveRecords=state.leaveRecords.filter(r=>r.employeeId!==selectedEmployeeId);state.commissions.forEach(c=>c.recipients=c.recipients.filter(id=>id!==selectedEmployeeId));selectedEmployeeId=null;save();render();toast("ลบแล้ว")};
addHolidayBtn.onclick=()=>{if(!holidayDate.value)return toast("เลือกวันที่");editingHolidays.push({date:holidayDate.value,note:holidayNote.value.trim()});holidayDate.value="";holidayNote.value="";renderHolidayList()};
addShiftBtn.onclick=newShift;
shiftBreakMode.onchange=updateBreakFields;
shiftForm.onsubmit=e=>{e.preventDefault();const s=state.shifts.find(x=>x.id===shiftId.value);if(!s)return;
  Object.assign(s,{name:shiftName.value.trim(),start:shiftStart.value,end:shiftEnd.value,lateGrace:n(shiftLateGrace.value),otGrace:n(shiftOtGrace.value),breakMode:shiftBreakMode.value,breakMinutes:n(shiftBreakMinutes.value),breakStart:shiftBreakStart.value,breakEnd:shiftBreakEnd.value});
  const selected=[...document.querySelectorAll("#shiftEmployees input:checked")].map(x=>x.value);
  state.employees.forEach(emp=>{if(emp.shiftId===s.id&&!selected.includes(emp.id))emp.shiftId="";if(selected.includes(emp.id))emp.shiftId=s.id});
  save();render();toast("บันทึกกะแล้ว")
};
deleteShiftBtn.onclick=()=>{if(!window.selectedShiftId||!confirm("ลบกะนี้ใช่หรือไม่"))return;state.employees.forEach(e=>{if(e.shiftId===window.selectedShiftId)e.shiftId=""});state.shifts=state.shifts.filter(s=>s.id!==window.selectedShiftId);window.selectedShiftId=null;save();render();toast("ลบกะแล้ว")};
attendanceFile.onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  importStatus.classList.remove("hidden");importStatus.innerHTML="กำลังตรวจสอบไฟล์...";
  try{
    const rows=csv(await f.text());

    const rawDates=rows.map(row=>pickField(row,["date","วันที่","work_date","attendance_date"]));
    const chosenFormat=attendanceDateFormat.value;
    const detectedOrder=chosenFormat==="auto"?detectDateOrder(rawDates):chosenFormat;

    const prepared=[];
    const problems=[];
    for(const row of rows){
      const employeeCode=pickField(row,["employee","employee_code","รหัสพนักงาน","employee_id","emp_code","code"]);
      const rawDate=pickField(row,["date","วันที่","work_date","attendance_date"]);
      const date=normalizeDate(rawDate,detectedOrder);
      const rawIn=pickField(row,["clock_in","เวลาเข้า","check_in","time_in","in"]);
      const rawOut=pickField(row,["clock_out","เวลาออก","check_out","time_out","out"]);
      const clockIn=rawIn?normalizeTime(rawIn):"";
      const clockOut=rawOut?normalizeTime(rawOut):"";
      const emp=state.employees.find(x=>x.code.toLowerCase()===employeeCode.toLowerCase());

      if(!employeeCode||!emp){problems.push(`แถว ${row.__row}: ไม่พบพนักงานรหัส "${employeeCode||"-"}"`);continue}
      if(!date){problems.push(`แถว ${row.__row}: วันที่ "${rawDate||"-"}" ไม่ถูกต้อง`);continue}
      if((rawIn&&!clockIn)||(rawOut&&!clockOut)){problems.push(`แถว ${row.__row}: รูปแบบเวลาไม่ถูกต้อง`);continue}

      prepared.push({emp,date,clockIn,clockOut});
    }

    if(attendanceImportMode.value==="replace_month"&&prepared.length){
      const monthKeys=[...new Set(prepared.map(x=>x.date.slice(0,7)))];
      const employeeIds=[...new Set(prepared.map(x=>x.emp.id))];
      state.attendance=state.attendance.filter(r=>!(monthKeys.includes(r.date.slice(0,7))&&employeeIds.includes(r.employeeId)));
    }

    let added=0,updated=0;
    for(const item of prepared){
      const existing=state.attendance.find(r=>r.employeeId===item.emp.id&&r.date===item.date);
      if(existing){
        existing.clockIn=item.clockIn;
        existing.clockOut=item.clockOut;
        existing.employeeCode=item.emp.code;
        existing.shiftId=item.emp.shiftId||"";
        existing.source="import";
        updated++;
      }else{
        state.attendance.push({
          id:uid(),employeeId:item.emp.id,employeeCode:item.emp.code,shiftId:item.emp.shiftId||"",
          date:item.date,clockIn:item.clockIn,clockOut:item.clockOut,source:"import"
        });
        added++;
      }
    }

    syncAbsenceFromAttendance();save();

    if(prepared.length){
      const importedMonths=[...new Set(prepared.map(x=>x.date.slice(0,7)))];
      // ถ้าไฟล์มีข้อมูลเดือนเดียว ให้เปิดรอบเงินเดือนตามเดือนในไฟล์
      // เช่น วันที่ 1 ก.ย. นำเข้าเวลาเดือน ส.ค. ระบบจะแสดงรอบ ส.ค.
      if(importedMonths.length===1){
        monthPicker.value=importedMonths[0];
        window.selectedHolidayYear=Number(importedMonths[0].slice(0,4));
      }
      const importedEmployeeIds=[...new Set(prepared.map(x=>x.emp.id))];
      window.selectedAttendanceEmployee=importedEmployeeIds.length===1?importedEmployeeIds[0]:"all";
    }
    render();

    const importedRecords=prepared.map(item=>state.attendance.find(r=>r.employeeId===item.emp.id&&r.date===item.date)).filter(Boolean);
    const counts={work:0,leave:0,off:0,holiday:0,absent:0,incomplete:0};
    importedRecords.forEach(r=>{const code=attendanceStatus(r).code;counts[code]=(counts[code]||0)+1});

    const formatLabel=detectedOrder==="mdy"?"เดือน/วัน/ปี":detectedOrder==="dmy"?"วัน/เดือน/ปี":"ปี-เดือน-วัน";
    const detail=problems.slice(0,5).map(x=>`<li>${esc(x)}</li>`).join("");
    importStatus.innerHTML=`
      <b>นำเข้าเสร็จแล้ว</b>
      <div>รูปแบบวันที่: ${formatLabel}</div>
      <div>เดือนในไฟล์: ${[...new Set(prepared.map(x=>x.date.slice(0,7)))].join(", ")||"-"}</div>
      <div>อ่านจากไฟล์ ${rows.length} แถว · เพิ่มใหม่ ${added} · อัปเดต ${updated} · ข้าม ${problems.length}</div>
      <div>ทำงาน ${counts.work} · วันหยุดประจำ ${counts.off} · นักขัตฤกษ์ ${counts.holiday} · ขาดงาน ${counts.absent}</div>
      ${detail?`<ul style="margin:8px 0 0;padding-left:18px">${detail}</ul>`:""}
      ${problems.length>5?`<div class="muted">และปัญหาอื่นอีก ${problems.length-5} รายการ</div>`:""}`;
    toast(`นำเข้า ${prepared.length} แถว`);
  }catch(err){
    importStatus.innerHTML=`<b>นำเข้าไม่สำเร็จ</b><div>${esc(err.message)}</div>`;
    alert(`นำเข้าไม่สำเร็จ: ${err.message}`);
  }
  e.target.value="";
};
downloadTemplateBtn.onclick=()=>download("attendance-template.csv","\uFEFFemployee_code,date,clock_in,clock_out\nEMP001,2026-08-01,09:00,18:30","text/csv");
addAttendanceBtn.onclick=()=>{if(!manualEmployee.value||!manualDate.value||!manualIn.value||!manualOut.value)return toast("กรอกข้อมูลให้ครบ");const emp=state.employees.find(e=>e.id===manualEmployee.value);state.attendance.push({id:uid(),employeeId:emp.id,employeeCode:emp.code,shiftId:manualShift.value||emp.shiftId||"",date:manualDate.value,clockIn:manualIn.value,clockOut:manualOut.value});save();render();toast("เพิ่มเวลาแล้ว")};
function deleteAttendance(id){state.attendance=state.attendance.filter(r=>r.id!==id);syncAbsenceFromAttendance();save();render()}
clearAttendanceBtn.onclick=()=>{if(!confirm("ล้างข้อมูลเวลาเดือนนี้ใช่หรือไม่"))return;state.attendance=state.attendance.filter(r=>!r.date.startsWith(month()));syncAbsenceFromAttendance();save();render()};
addLeaveBtn.onclick=()=>{
  const employeeSelect=document.getElementById("leaveEmployee");
  const dateInput=document.getElementById("leaveDate");
  const typeSelect=document.getElementById("leaveType");
  const qtyInput=document.getElementById("leaveQty");
  const noteInput=document.getElementById("leaveNote");

  const emp=state.employees.find(e=>e.id===employeeSelect.value);
  const type=getLeaveType(typeSelect.value);
  const date=dateInput.value;
  const qty=n(qtyInput.value);

  if(!emp)return toast("เลือกพนักงานก่อน");
  if(!date)return toast("เลือกวันที่ก่อน");
  if(!type)return toast("เลือกประเภทก่อน");
  if(qty<=0)return toast("จำนวนต้องมากกว่า 0");

  const deduction=calculateLeaveDeduction(emp,type,qty,date);
  const record={
    id:uid(),
    employeeId:emp.id,
    date,
    typeId:type.id,
    typeNameSnapshot:type.name,
    categorySnapshot:type.category,
    qty,
    deduction,
    note:noteInput.value.trim(),
    source:"manual",
    createdAt:new Date().toISOString()
  };

  // ลบขาดงานอัตโนมัติของวันเดียวกันก่อน แล้วแทนด้วยรายการที่ผู้ใช้เลือก
  state.leaveRecords=state.leaveRecords.filter(r=>!(
    r.source==="attendance_import" &&
    r.employeeId===emp.id &&
    r.date===date
  ));
  state.leaveRecords.push(record);
  syncAbsenceFromAttendance();
  save();

  // คงพนักงานและประเภทเดิมไว้ เพื่อกรอกรายการถัดไปได้เร็ว
  qtyInput.value=type.unit==="minute"?"0":"1";
  noteInput.value="";

  render();
  page("leave");
  toast(`บันทึก ${type.name} ของ ${emp.name} แล้ว`);
};
function deleteLeave(id){
  const record=state.leaveRecords.find(r=>r.id===id);
  if(!record)return;
  if(!confirm("ลบรายการนี้ใช่หรือไม่"))return;
  state.leaveRecords=state.leaveRecords.filter(r=>r.id!==id);
  syncAbsenceFromAttendance();
  save();
  render();
  page("leave");
  toast("ลบรายการแล้ว");
}


addEarningTypeBtn.onclick=newEarningType;
earningTypeMode.onchange=updateEarningTypeFields;
earningTypeForm.onsubmit=e=>{
  e.preventDefault();
  const type=getEarningType(earningTypeId.value);if(!type)return;
  const previousAmount=n(type.defaultAmount);
  Object.assign(type,{
    name:earningTypeName.value.trim(),
    mode:earningTypeMode.value,
    active:earningTypeActive.value==="active",
    defaultAmount:n(earningDefaultAmount.value),
    rules:{
      noAbsent:bonusNoAbsent.checked,
      noLeave:bonusNoLeave.checked,
      noLate:bonusNoLate.checked,
      noEarly:bonusNoEarly.checked
    }
  });
  if(type.mode!=="manual"&&previousAmount!==n(type.defaultAmount)){
    for(const emp of state.employees)for(const a of (emp.earningAssignments||[])){
      if(a.typeId===type.id&&n(a.amount)===previousAmount)a.amount=n(type.defaultAmount);
    }
  }
  save();render();toast("บันทึกรายการเงินเพิ่มแล้ว")
};
deleteEarningTypeBtn.onclick=()=>{
  const type=getEarningType(earningTypeId.value);if(!type)return;
  if(!confirm(`ลบรายการ "${type.name}" ใช่หรือไม่`))return;
  state.earningTypes=state.earningTypes.filter(t=>t.id!==type.id);
  state.employees.forEach(emp=>{
    emp.earningAssignments=(emp.earningAssignments||[]).filter(a=>a.typeId!==type.id);
  });
  window.selectedEarningTypeId=null;
  save();render();toast("ลบรายการเงินเพิ่มแล้ว")
};
payslipEmployee.onchange=renderPayslip;
printPayslipBtn.onclick=()=>{
  if(!payslipEmployee.value)return toast("เลือกพนักงานก่อน");
  window.print();
};

addLeaveTypeBtn.onclick=newLeaveType;
leaveQuotaEnabled.onchange=updateLeaveTypeFields;
leaveDeductionMethod.onchange=updateLeaveTypeFields;
leaveTypeForm.onsubmit=e=>{
  e.preventDefault();
  const type=getLeaveType(leaveTypeId.value);if(!type)return;
  Object.assign(type,{
    name:leaveTypeName.value.trim(),
    category:leaveTypeCategory.value,
    unit:leaveTypeUnit.value,
    active:leaveTypeActive.value==="active",
    quotaEnabled:leaveQuotaEnabled.value==="yes",
    quota:n(leaveQuotaAmount.value),
    deductionMethod:leaveDeductionMethod.value,
    fixedAmount:n(leaveFixedAmount.value),
    hoursPerDay:n(leaveHoursPerDay.value)||8,
    overQuotaMethod:leaveOverQuotaMethod.value
  });
  state.leaveRecords.filter(r=>r.source==="attendance_import"&&r.typeId===type.id).forEach(r=>{
    const emp=state.employees.find(e=>e.id===r.employeeId);
    r.deduction=calculateLeaveDeduction(emp,type,r.qty,r.date);
    r.typeNameSnapshot=type.name;
    r.categorySnapshot=type.category;
  });
  save();render();toast("บันทึกประเภทแล้ว")
};
deleteLeaveTypeBtn.onclick=()=>{
  const id=leaveTypeId.value;
  const type=getLeaveType(id);if(!type)return;
  if(!confirm(`ลบประเภท "${type.name}" ใช่หรือไม่\nรายการย้อนหลังจะยังคงชื่อเดิมไว้`))return;
  state.leaveTypes=state.leaveTypes.filter(t=>t.id!==id);
  window.selectedLeaveTypeId=null;
  save();render();toast("ลบประเภทแล้ว")
};
[leaveEmployee,leaveType,leaveQty,leaveDate].forEach(el=>{
  el.addEventListener(el.tagName==="INPUT"?"input":"change",()=>{
    if(el===leaveType)window.selectedLeaveEntryType=leaveType.value;
    updateLeaveEntryPreview();
  });
});

commissionType.onchange=()=>{const p=commissionType.value==="profit";profitWrap.classList.toggle("hidden",!p);percentWrap.classList.toggle("hidden",!p);amountWrap.classList.toggle("hidden",p);sourceWrap.classList.remove("hidden");updateCommissionPreview()};
[commissionAmount,commissionProfit,commissionPercent].forEach(x=>x.oninput=updateCommissionPreview);
addCommissionBtn.onclick=()=>{const recipients=selectedRecipients(),total=commissionTotalInput();if(!commissionName.value.trim()||!total||!recipients.length)return toast("กรอกข้อมูลและเลือกผู้รับ");state.commissions.push({id:uid(),month:month(),name:commissionName.value.trim(),type:commissionType.value,source:commissionSource.value.trim(),amount:n(commissionAmount.value),profit:n(commissionProfit.value),percent:n(commissionPercent.value),total,recipients});save();commissionName.value="";commissionSource.value="";commissionAmount.value="";commissionProfit.value="";commissionPercent.value="";render();toast("บันทึกคอมมิชชั่นแล้ว")};
function deleteCommission(id){state.commissions=state.commissions.filter(c=>c.id!==id);save();render()}
exportPayrollBtn.onclick=()=>{const rows=state.employees.map(payroll),data=[["รหัส","ชื่อ","เงินเดือน","OT","เงินเพิ่มรวม","รายละเอียดเงินเพิ่ม","คอมมิชชั่น","หักประจำ","หักลา/ขาด","สุทธิ"],...rows.map(r=>[r.emp.code,r.emp.name,r.salary,r.otPay,r.extra,r.namedEarnings.map(x=>`${x.name}:${x.amount}`).join(" | "),r.commission,r.fixedDeduction,r.leaveDed,r.net])];download(`payroll-${month()}.csv`,"\uFEFF"+data.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n"),"text/csv")};

addPublicHolidayBtn.onclick=()=>{
  const date=normalizeDate(publicHolidayDate.value,"ymd");
  const name=publicHolidayName.value.trim();
  if(!date||!name)return toast("กรอกวันที่และชื่อวันหยุด");
  if(state.publicHolidays.some(h=>h.date===date&&h.active!==false))return toast("วันที่นี้มีวันหยุดใช้งานอยู่แล้ว");
  state.publicHolidays.push({id:uid(),date,name,type:publicHolidayType.value,active:true,source:"custom"});
  publicHolidayDate.value="";publicHolidayName.value="";save();syncAbsenceFromAttendance();save();render();toast("เพิ่มวันหยุดแล้ว")
};
resetHolidayYearBtn.onclick=()=>{
  const year=Number(holidayYear.value);
  if(year!==2026)return alert("ขณะนี้มีรายการมาตรฐานอัตโนมัติสำหรับปี 2026 ก่อน พี่สามารถเพิ่มปีอื่นเองได้");
  if(!confirm("คืนค่ารายการมาตรฐานปี 2026 โดยเก็บรายการที่พี่เพิ่มเองไว้ ใช่หรือไม่"))return;
  state.publicHolidays=state.publicHolidays.filter(h=>!(h.source==="default"&&h.date.startsWith("2026-")));
  state.publicHolidays.push(...structuredClone(DEFAULT_HOLIDAYS_2026));
  save();syncAbsenceFromAttendance();save();render();toast("คืนค่ารายการมาตรฐานแล้ว")
};

moneyRounding.onchange=()=>{
  state.settings.moneyRounding=moneyRounding.value;
  save();render();toast("เปลี่ยนการปัดเศษแล้ว");
};
saveSettingsBtn.onclick=()=>{
  Object.assign(state.settings,{
    companyName:companyName.value.trim(),
    workStart:workStart.value,
    workEnd:workEnd.value,
    breakMinutes:n(breakMinutes.value),
    lateGrace:n(lateGrace.value),
    otGrace:n(otGrace.value),
    moneyRounding:moneyRounding.value
  });
  save();render();toast("บันทึกการตั้งค่าแล้ว")
};
backupBtn.onclick=()=>{
  const payload={
    app:"Payroll Easy",
    version:"7.2",
    exportedAt:new Date().toISOString(),
    data:state
  };
  download(
    `payroll-easy-backup-${new Date().toISOString().slice(0,10)}.json`,
    JSON.stringify(payload,null,2),
    "application/json"
  );
  toast("สำรองข้อมูลแล้ว");
};
restoreInput.onchange=async e=>{
  const file=e.target.files?.[0];
  if(!file)return;

  try{
    const parsed=JSON.parse(await file.text());
    const raw=parsed?.data&&typeof parsed.data==="object"?parsed.data:parsed;

    if(!raw||typeof raw!=="object"||Array.isArray(raw)){
      throw new Error("รูปแบบไฟล์สำรองไม่ถูกต้อง");
    }

    const restored={
      ...structuredClone(defaults),
      ...raw,
      settings:{...structuredClone(defaults.settings),...(raw.settings||{})},
      employees:Array.isArray(raw.employees)?raw.employees:[],
      shifts:Array.isArray(raw.shifts)?raw.shifts:[],
      attendance:Array.isArray(raw.attendance)?raw.attendance:[],
      leaveRecords:Array.isArray(raw.leaveRecords)?raw.leaveRecords:[],
      leaveTypes:Array.isArray(raw.leaveTypes)&&raw.leaveTypes.length?raw.leaveTypes:structuredClone(DEFAULT_LEAVE_TYPES),
      earningTypes:Array.isArray(raw.earningTypes)&&raw.earningTypes.length?raw.earningTypes:structuredClone(DEFAULT_EARNING_TYPES),
      commissions:Array.isArray(raw.commissions)?raw.commissions:[],
      publicHolidays:Array.isArray(raw.publicHolidays)&&raw.publicHolidays.length?raw.publicHolidays:structuredClone(DEFAULT_HOLIDAYS_2026)
    };

    restored.employees=restored.employees.map(emp=>({
      ...emp,
      earningAssignments:Array.isArray(emp.earningAssignments)?emp.earningAssignments:[]
    }));

    restored.leaveRecords=restored.leaveRecords.map(record=>{
      const mappedId=record.typeId||legacyLeaveMap[record.type]||record.type||"";
      const type=restored.leaveTypes.find(t=>t.id===mappedId);
      return{
        ...record,
        typeId:mappedId,
        typeNameSnapshot:record.typeNameSnapshot||type?.name||record.type||"รายการ",
        categorySnapshot:record.categorySnapshot||type?.category||"other"
      };
    });

    state=restored;
    selectedEmployeeId=state.employees[0]?.id||null;
    window.selectedAttendanceEmployee="all";

    save();

    // คงเดือนที่พี่เลือกอยู่ ไม่เปลี่ยนเดือนอัตโนมัติ
    render();
    page("dashboard");

    alert(
      `กู้คืนข้อมูลสำเร็จ\n`+
      `พนักงาน ${state.employees.length} คน\n`+
      `เวลา ${state.attendance.length} รายการ\n`+
      `ลา/ขาด ${state.leaveRecords.length} รายการ\n\n`+
      `ระบบคงเดือนที่เลือกอยู่ไว้ กรุณาเลือกเดือนที่ต้องการดูด้านบน`
    );
  }catch(err){
    console.error(err);
    alert(`กู้คืนไม่สำเร็จ\n${err.message}`);
  }finally{
    e.target.value="";
  }
};
resetBtn.onclick=()=>{if(!confirm("ล้างข้อมูลทั้งหมดใช่หรือไม่"))return;state=structuredClone(defaults);selectedEmployeeId=null;window.selectedHolidayYear=Number(month().slice(0,4));save();render()};
window.selectEarningType=selectEarningType;window.selectLeaveType=selectLeaveType;window.selectAttendanceEmployee=selectAttendanceEmployee;window.editPublicHoliday=editPublicHoliday;window.togglePublicHoliday=togglePublicHoliday;window.deletePublicHoliday=deletePublicHoliday;window.selectEmployee=selectEmployee;window.selectShift=selectShift;window.removeHoliday=removeHoliday;window.deleteAttendance=deleteAttendance;window.deleteLeave=deleteLeave;window.deleteCommission=deleteCommission;
const now=new Date();
const payrollDefault=new Date(now.getFullYear(),now.getMonth()-1,1);
monthPicker.value=`${payrollDefault.getFullYear()}-${String(payrollDefault.getMonth()+1).padStart(2,"0")}`;
manualDate.value=leaveDate.value=iso(now);
render();
