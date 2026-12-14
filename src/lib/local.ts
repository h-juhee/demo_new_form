const key = 'clinicfolio-v1-schedules'
const clinics = ['솔여울','온새빛','푸른이음','라온결','다온숲','봄가온','하늘모아','꽃마루']
const doctors = ['윤다빈','박서율','한도윤','민예린','차서우','오지완','류은재','이하온']

function samples() {
  const now = new Date()
  return [-1,0,1,2,3].flatMap(offset => {
    const date = new Date(now.getFullYear(), now.getMonth()+offset, 1)
    const targetMonth = date.getFullYear()+'년 '+(date.getMonth()+1)+'월'
    return [...clinics, clinics[0]].map((name,i) => {
      let day = 2 + (i*3 + offset + 1)%26
      if(new Date(date.getFullYear(),date.getMonth(),day).getDay()===0) day++
      const tag = ['휴진','오전진료','야간진료'][i%3]
      return {
        id: 'sample-'+date.getTime()+'-'+i, targetMonth,
        clinicName:name+'치과의원', doctorName:doctors[i%8],
        tagData:{[tag]:day+'일'} as Record<string,string>,
        scheduleData: day+'일: '+tag,
        events:i%3===1?'어린이 구강검진 예약 주간':'',
        printSizes:i%2?['A4']:['A3','A4'],
        extraRequest:i%2?'접수대 비치용으로 부탁드립니다.':'',
        doctorTime:['','09:30~13:00','10:00~20:30'][i%3],
        calendarText:'일요일 정기 휴무',specialNote:i===8?'야간 일정 추가 반영 요청':'',
        holidayReason:tag==='휴진'?'보수교육 참석':'',
        status:['접수','검토','처리완료'][(i+1)%3],assignee:['신하람','임유진'][i%2],
        submittedAt:new Date(date.getFullYear(),date.getMonth()-1,12+i,10).toISOString().slice(0,10)
      }
    })
  })
}

export async function localRequest(path:string, options:RequestInit={}) {
  await new Promise(resolve=>setTimeout(resolve,240))
  const reply = (data:object={}) => Response.json({success:true,...data})
  const body = typeof options.body==='string'? JSON.parse(options.body):{}
  const pageId = crypto.randomUUID?.() ?? Date.now().toString(36)
  if(path==='/local/admin/verify') return reply({success:body.username==='viewer' && body.token==='viewer'})
  if(path==='/local/submit') return reply({pageId})

  const saved=localStorage.getItem(key)
  let rows:ReturnType<typeof samples>=saved?JSON.parse(saved):samples()
  const url=new URL(path,location.origin)
  if(url.pathname==='/local/admin/schedules'){
    if(!saved) localStorage.setItem(key,JSON.stringify(rows))
    return reply({records:rows.filter(r=>r.targetMonth===url.searchParams.get('month'))})
  }
  if(path==='/local/admin/schedule/merge'){
    rows=rows.filter(r=>!body.archiveIds.includes(r.id))
    const record=rows.find(r=>r.id===body.primaryId)
    if(!record) return reply({success:false})
    Object.assign(record,body.merged)
    record.scheduleData=Object.entries(record.tagData).filter(([,v])=>v).map(([tag,v])=>v+': '+tag).join('\n')
  }else if(path.startsWith('/local/admin/schedule/')){
    const id=path.split('/').pop()
    if(options.method==='DELETE') rows=rows.filter(r=>r.id!==id)
    else if(options.method==='PATCH') rows=rows.map(r=>r.id===id?{...r,...body}:r)
    else throw Error('지원하지 않는 동작')
  }else throw Error('지원하지 않는 경로')
  localStorage.setItem(key,JSON.stringify(rows))
  return reply({pageId})
}
