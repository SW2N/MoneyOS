// Thai. The app is written in English; when Thai is chosen, the words on the screen are swapped as they appear.
// One line for each text: English=Thai. # is a number, @ a date, {a} {b} any words (translated too when they are known).
// In the Thai half #2 means the second number, and so on. Text that is not here, such as a shop's name, stays as it is.
const THAI = `
Food=อาหาร
Meals out=กินข้าวนอกบ้าน
Delivery=เดลิเวอรี
Groceries=ของสดของใช้
Coffee=กาแฟ
Coffee beans=เมล็ดกาแฟ
Liquor=เครื่องดื่มแอลกอฮอล์
Snacks and desserts=ขนมและของหวาน
Other drinks=เครื่องดื่มอื่น
Bills=บิล
Electricity=ค่าไฟ
Water=ค่าน้ำ
Phone=ค่าโทรศัพท์
Home internet=เน็ตบ้าน
Transportation=เดินทาง
BTS and MRT=BTS และ MRT
Taxi and ride apps=แท็กซี่และแอปเรียกรถ
Fuel=น้ำมัน
Parking=ที่จอดรถ
Tolls=ทางด่วน
Car care=ดูแลรถ
Entertainment=บันเทิง
Movies=หนัง
Games=เกม
Concerts and events=คอนเสิร์ตและงานต่าง ๆ
Nights out=เที่ยวกลางคืน
Hobbies=งานอดิเรก
Books=หนังสือ
Health=สุขภาพ
Doctor and hospital=หมอและโรงพยาบาล
Medicine=ยา
Dental=ทันตกรรม
Vitamins=วิตามิน
Gym and sports=ฟิตเนสและกีฬา
Checkups=ตรวจสุขภาพ
Family=ครอบครัว
Money for parents=เงินให้พ่อแม่
Things for family=ของใช้ครอบครัว
Family meals=มื้ออาหารครอบครัว
Family health=สุขภาพครอบครัว
Home=บ้าน
Condo fee=ค่าส่วนกลางคอนโด
Repairs=ซ่อมแซม
Furniture=เฟอร์นิเจอร์
Appliances=เครื่องใช้ไฟฟ้า
Cleaning and supplies=ทำความสะอาดและของใช้
Shopping=ช้อปปิ้ง
Clothes=เสื้อผ้า
Shoes and bags=รองเท้าและกระเป๋า
Gadgets=แกดเจ็ต
Online orders=สั่งของออนไลน์
Personal care=ดูแลตัวเอง
Haircut=ตัดผม
Skincare=บำรุงผิว
Massage and spa=นวดและสปา
Subscriptions=ค่าสมาชิก
AI tools=เครื่องมือ AI
Music and video=เพลงและวิดีโอ
Cloud storage=พื้นที่คลาวด์
Other apps=แอปอื่น
Insurance=ประกัน
Life=ชีวิต
Car=รถ
Accident=อุบัติเหตุ
Critical illness=โรคร้ายแรง
Education=การศึกษา
Courses=คอร์สเรียน
Exams=ค่าสอบ
Books and materials=หนังสือและอุปกรณ์
Study abroad=เรียนต่อต่างประเทศ
Travel=ท่องเที่ยว
Flights=ตั๋วเครื่องบิน
Hotels=โรงแรม
Local transport=เดินทางในพื้นที่
Food on trips=อาหารระหว่างเที่ยว
Activities=กิจกรรม
Visa and travel insurance=วีซ่าและประกันเดินทาง
Gifts and donations=ของขวัญและบริจาค
Presents=ของขวัญ
Weddings and funerals=งานแต่งและงานศพ
Merit making=ทำบุญ
Charity=บริจาค
Fees and taxes=ค่าธรรมเนียมและภาษี
Bank fees=ค่าธรรมเนียมธนาคาร
Card annual fees=ค่าธรรมเนียมรายปีบัตร
Interest=ดอกเบี้ย
Income tax=ภาษีเงินได้
Fines=ค่าปรับ
Other=อื่น ๆ
Others=อื่น ๆ
Not sorted yet=ยังไม่จัดหมวด
Not sorted=ยังไม่จัดหมวด
Salary=เงินเดือน
First half=งวดแรก
Second half=งวดหลัง
Bonus=โบนัส
Gift=ของขวัญ
From parents=จากพ่อแม่
From others=จากคนอื่น
Selling things=ขายของ
Second-hand items=ของมือสอง
Other sales=ขายอย่างอื่น
Business=ธุรกิจ
Sales=ยอดขาย
Services=บริการ
Lottery and gambling=ลอตเตอรี่และพนัน
Lottery winnings=ถูกลอตเตอรี่
Other winnings=เงินรางวัลอื่น
Interest and dividends=ดอกเบี้ยและปันผล
Bank interest=ดอกเบี้ยธนาคาร
Stock dividends=ปันผลหุ้น
Fund dividends=ปันผลกองทุน
Other income=รายรับอื่น
Cashback=เงินคืน
Tax refund=คืนภาษี
Anything else=อย่างอื่น
Living=ค่ากินอยู่
Living costs=ค่ากินอยู่
Living costs, an estimate=ค่ากินอยู่ (ประมาณ)
an estimate=ประมาณ
Transaction=รายการ
You can spend=ใช้ได้
You are short=เงินขาด
a day until {a}=ต่อวัน จนถึง{a}
payday=วันเงินเดือนออก
# in total=รวม #
Spent # this month,=เดือนนี้ใช้ไป #
Spent # this month.=เดือนนี้ใช้ไป #
# under=เหลืออีก #
# over=เกิน #
limit=จากงบ
What’s next=กำลังจะมาถึง
What happened=ที่ผ่านมา
Payday=เงินเดือน
Pockets=กระเป๋า
12 months=12 เดือน
Now=ตอนนี้
Late=เลยกำหนด
Today=วันนี้
today=วันนี้
Tomorrow=พรุ่งนี้
tomorrow=พรุ่งนี้
Yesterday=เมื่อวาน
yesterday=เมื่อวาน
# of #=# จาก #2
# spent=ใช้ไป #
Search=ค้นหา
Report=รายงาน
Upload=อัปโหลด
Owed to you=ค้างคุณ
Settings=ตั้งค่า
Back=กลับ
Close=ปิด
Cancel=ยกเลิก
Save=บันทึก
Saving…=กำลังบันทึก…
Done=เสร็จ
Add=เพิ่ม
Remove=เอาออก
Delete=ลบ
Undo=เลิกทำ
Change=แก้ไข
Yes=ใช่
No=ไม่ใช่
Yes, add it=ใช่ เพิ่มเลย
Fill=เติม
Move=ย้าย
Open=เปิด
Set=ตั้ง
Off=ปิด
Answer all #=ตอบทั้งหมด # ข้อ
# to answer=รอคำตอบ # ข้อ
An answer is remembered, so the same shop or person is filed next time.=แอปจะจำคำตอบไว้ ครั้งหน้าร้านหรือคนเดิมจะเข้าหมวดเอง
Money came in. What was it?=มีเงินเข้า คือเงินอะไร
Money went out. What was it?=มีเงินออก คือค่าอะไร
What was this for?=จ่ายค่าอะไร
What was it for?=จ่ายค่าอะไร
What was it?=คือเงินอะไร
My own transfer=โอนของฉันเอง
My own account=บัญชีของฉันเอง
Something else=อย่างอื่น
Someone else’s=ของคนอื่น
Is this your own account?=นี่คือบัญชีของคุณไหม
Is this wallet yours?=นี่คือวอลเล็ตของคุณไหม
Is this the same payment twice?=รายการนี้ซ้ำกันไหม
Remove this one=ลบรายการนี้
Keep both=เก็บทั้งสองรายการ
Kept both=เก็บไว้ทั้งสองรายการแล้ว
Paid you back=จ่ายคืนคุณแล้ว
Paid back=จ่ายคืนแล้ว
{a} paid you back=จ่ายคืนจาก {a}
Take this from the {a} pocket?=หักจากกระเป๋า {a} ไหม
Which account was this?=รายการนี้ของบัญชีไหน
Which account is it?=บัญชีไหน
@, # to #=@ เวลา # ถึง #2
All sorted=ตอบครบแล้ว
Nothing needs your answer=ไม่มีอะไรรอคำตอบ
Anything the app is unsure about waits here.=เรื่องที่แอปไม่แน่ใจจะรออยู่ที่นี่
Needs your answer=รอคำตอบจากคุณ
Records=รายการ
Name, category or note=ชื่อ หมวด หรือโน้ต
This month=เดือนนี้
All=ทั้งหมด
Spend=จ่าย
Receive=รับ
Transfer=โอน
# spent. Moves between your own accounts are not counted.=ใช้ไป # ไม่นับการโอนระหว่างบัญชีของคุณ
split with #=หารกับ # คน
No records in this month=เดือนนี้ไม่มีรายการ
No records yet=ยังไม่มีรายการ
Choose another month.=เลือกเดือนอื่น
Try another word.=ลองคำอื่น
Nothing here=ไม่มีอะไรที่นี่
Payments show up here as bank emails arrive, or when you add them.=รายการจะขึ้นที่นี่เมื่ออีเมลธนาคารเข้า หรือเมื่อคุณเพิ่มเอง
See all records=ดูรายการทั้งหมด
See everything in the report=ดูทั้งหมดในรายงาน
Spending report=รายงานการใช้จ่าย
Summary in words=สรุปเป็นประโยค
Month before=เดือนก่อน
Month after=เดือนถัดไป
spent so far.=ใช้ไปแล้ว
spent so far=ใช้ไปแล้ว
came in.=รับเข้ามา
Day by day=รายวัน
Limit #=งบ #
By category=ตามหมวด
#%,=#%
# more=มากขึ้น #
# less=น้อยลง #
than @=กว่า@
the same as @=เท่ากับ@
the same=เท่าเดิม
Month by month=รายเดือน
See records=ดูรายการ
{a} in short=สรุป{a}
Your month in a few sentences=เดือนของคุณในไม่กี่ประโยค
Spending limits=งบใช้จ่าย
The mark on each bar shows today.=ขีดบนแถบคือวันนี้
Everything=ทุกหมวด
Everything together=รวมทุกหมวด
# left=เหลือ #
No limit yet=ยังไม่ตั้งงบ
No limit for this yet=ยังไม่มีงบสำหรับหมวดนี้
# spent this month=เดือนนี้ใช้ไป #
Set a limit=ตั้งงบ
Set the most you want to spend in a month, in total or for one category.=ตั้งยอดสูงสุดที่อยากใช้ต่อเดือน ทั้งหมดหรือเฉพาะหมวด
Most to spend in a month (baht)=ใช้ได้สูงสุดต่อเดือน (บาท)
What to limit=ตั้งงบให้หมวด
Add limit=เพิ่มงบ
Change limit=แก้ไขงบ
Add a limit=เพิ่มงบ
That already has a limit.=หมวดนี้มีงบแล้ว
To pay in @=ต้องจ่ายใน@
Due {a}=ครบกำหนด{a}
Due on @=ครบกำหนด @
Due @=ครบกำหนด @
money is ready=เงินพร้อมแล้ว
the money is ready=เงินพร้อมแล้ว
Money is ready=เงินพร้อมแล้ว
Send # more to {a}=โอนเพิ่ม # ไป {a}
Send # to {a}=โอน # ไป {a}
send # first=โอน # ก่อน
from the {a} pocket=จากกระเป๋า {a}
# days late=เลยมา # วัน
All paid=จ่ายครบแล้ว
Already paid=จ่ายแล้ว
You ticked this off.=คุณติ๊กว่าจ่ายแล้ว
Pay it in your bank app, then record it here.=จ่ายในแอปธนาคารก่อน แล้วบันทึกที่นี่
Pay it in your bank app first. This records the payment and lowers the pocket.=จ่ายในแอปธนาคารก่อน แล้วแอปจะบันทึกและหักจากกระเป๋า
Record payment=บันทึกการจ่าย
Just tick it off=แค่ติ๊กว่าจ่ายแล้ว
Marked as done=ทำเครื่องหมายว่าเสร็จแล้ว
Marked as not paid=ทำเครื่องหมายว่ายังไม่จ่าย
It is not paid=ยังไม่ได้จ่าย
Change bill=แก้ไขบิล
Add bill=เพิ่มบิล
Add a bill=เพิ่มบิล
Bill=บิล
No bills yet=ยังไม่มีบิล
Add rent, phone, condo fee or insurance. A payment in the same category ticks the bill off for you.=เพิ่มค่าเช่า ค่าโทรศัพท์ ค่าส่วนกลาง หรือประกัน เมื่อมีรายการในหมวดเดียวกัน บิลจะถูกติ๊กให้เอง
Not yearly=ไม่ใช่รายปี
Every month=ทุกเดือน
Every year=ทุกปี
Every month, day #=ทุกเดือน วันที่ #
Every year, @=ทุกปี @
Day #=วันที่ #
a month=ต่อเดือน
# a month=เดือนละ #
, or # a year=หรือปีละ #
a month, or # a year=ต่อเดือน หรือปีละ #
Found in your records=เจอในรายการของคุณ
Is this a subscription?=นี่คือค่าสมาชิกไหม
# payments, about a month apart=จ่าย # ครั้ง ห่างกันราวหนึ่งเดือน
Yours=ของคุณ
Subscription=ค่าสมาชิก
Add a subscription=เพิ่มค่าสมาชิก
It will not be suggested again=จะไม่แนะนำรายการนี้อีก
# found that you have not added=เจอ # รายการที่ยังไม่ได้เพิ่ม
Installments=ผ่อนชำระ
Installment=ผ่อนชำระ
still to pay, # in the next bills. The last part is due @.=ยังต้องจ่าย บิลหน้า # งวดสุดท้าย @
Paying now=กำลังผ่อน
Finished=ผ่อนครบแล้ว
Part # of # is due @. # left.=งวดที่ # จาก #2 ครบกำหนด @ เหลือ #3
No installments=ไม่มีรายการผ่อน
Add one you are paying now, or open a card payment and choose Pay in parts.=เพิ่มรายการที่กำลังผ่อน หรือเปิดรายการบัตรแล้วเลือกผ่อนจ่าย
Pay in parts=ผ่อนจ่าย
Pay # in parts=ผ่อน #
Number of months=จำนวนเดือน
Months left=เหลือกี่เดือน
Still left to pay (baht)=ยอดที่ยังต้องผ่อน (บาท)
Next installment is due=งวดถัดไปครบกำหนด
First part is due=งวดแรกครบกำหนด
What you bought=ซื้ออะไร
Each month then counts only its own part as spending and in the card bill.=แต่ละเดือนจะนับเฉพาะงวดของเดือนนั้นเป็นรายจ่ายและในบิลบัตร
Installments belong to a card.=การผ่อนต้องอยู่กับบัตร
Stop the installments=เลิกผ่อน
The full amount counts now.=นับเต็มจำนวนแล้ว
# a month for # months.=เดือนละ # นาน #2 เดือน
Payday plan=แผนวันเงินเดือนออก
arrives on @ and lasts until @=เข้า@ ใช้ถึง @2
arrives {a} and lasts until @=เข้า{a} ใช้ถึง @
# has a job=มีหน้าที่แล้ว #
# to live on=ใช้ชีวิต #
To live on=ใช้ชีวิต
Set aside first=กันไว้ก่อน
Pocket=กระเป๋า
Mark # for pockets=กัน # เข้ากระเป๋า
Bills until @=บิลจนถึง @
Add your salary to see how to divide it.=เพิ่มเงินเดือนเพื่อดูว่าควรแบ่งอย่างไร
Add salary=เพิ่มเงินเดือน
No salary yet=ยังไม่มีเงินเดือน
Free=ใช้ได้
Fill #=เติม #
Fill now=เติมเลย
Filled this month=เติมครบเดือนนี้แล้ว
Move money=ย้ายเงิน
# pockets=# กระเป๋า
# pocket=# กระเป๋า
of #=จาก #
by @=ภายใน @
Fill when you like=เติมเมื่อไหร่ก็ได้
Fill your pockets=เติมกระเป๋า
Nothing moves in your bank. The money stays in {a} and is only marked, so you do not spend it.=เงินไม่ได้ย้ายในธนาคาร ยังอยู่ใน {a} แค่ทำเครื่องหมายไว้เพื่อไม่ให้เผลอใช้
has #=มี #
In {a}. It has all you need.=อยู่ใน {a} มีครบตามที่ต้องใช้แล้ว
In {a}.=อยู่ใน {a}
It has all you need.=มีครบตามที่ต้องใช้แล้ว
# more to reach #.=อีก # จะครบ #2
# more to reach # by @.=อีก # จะครบ #2 ภายใน @
Filled=เติมเงิน
Set aside at the start=กันไว้ตอนเริ่ม
Moved=ย้ายแล้ว
Put money in=เติมเงิน
Take money out=เอาเงินออก
Pay a bill=จ่ายบิล
Pay a bill from a pocket=จ่ายบิลจากกระเป๋า
Free money=เงินที่ใช้ได้
Back to free money=กลับเป็นเงินที่ใช้ได้
From pocket=จากกระเป๋า
Into=เข้า
From=จาก
To=ไป
Divide into pockets=แบ่งเป็นกระเป๋า
Divide one account by purpose=แบ่งบัญชีเดียวตามเป้าหมาย
One account, divided your way=บัญชีเดียว แบ่งได้ตามใจ
Keep all your money in one bank account. Pockets mark which part is for the condo fee, insurance or a trip, so you never spend it by mistake.=เก็บเงินไว้บัญชีเดียว กระเป๋าจะบอกว่าส่วนไหนเป็นค่าส่วนกลาง ประกัน หรือทริป จะได้ไม่เผลอใช้
Your pockets hold more than the account has. Move some money out of a pocket.=เงินในกระเป๋ามากกว่าเงินในบัญชี ย้ายเงินออกจากกระเป๋าบ้าง
Add pocket=เพิ่มกระเป๋า
Add a pocket=เพิ่มกระเป๋า
Change pocket=แก้ไขกระเป๋า
What it is for=ไว้ทำอะไร
How much you need (baht)=ต้องใช้เท่าไหร่ (บาท)
Needed by=ต้องใช้ภายใน
Set aside each month. Leave empty to work it out from the date=กันเดือนละเท่าไหร่ เว้นว่างให้คำนวณจากวันที่
Already set aside now (baht)=ตอนนี้กันไว้แล้ว (บาท)
Where the money is=เงินอยู่บัญชีไหน
Move its money out first, so it is free to spend again.=ย้ายเงินออกก่อน เพื่อให้กลับมาใช้ได้
Choose two different places.=เลือกสองที่ที่ต่างกัน
Those pockets are in two different accounts. Move the money in your bank first.=สองกระเป๋านี้อยู่คนละบัญชี โอนเงินในธนาคารก่อน
Use a pocket=ใช้เงินจากกระเป๋า
Which pocket paid for this?=จ่ายจากกระเป๋าไหน
No pocket=ไม่ใช้กระเป๋า
Taken from {a}=หักจาก {a} แล้ว
Investments=การลงทุน
Investment=การลงทุน
on # you put in=จากเงินลงทุน #
What you hold=สิ่งที่ถืออยู่
#, #%=#, #2%
Dividends in #=ปันผลปี #
Add dividend=เพิ่มปันผล
Add a dividend=เพิ่มปันผล
Amount you received (baht)=ได้รับ (บาท)
Paid into=เข้าบัญชี
None were recorded yet.=ยังไม่มีบันทึก
Add what you put in to see the gain=ใส่เงินลงทุนเพื่อดูกำไร
Money you have put in (baht)=เงินที่ลงไป (บาท)
No investments yet=ยังไม่มีการลงทุน
Add an investment=เพิ่มการลงทุน
Add a fund, shares or gold you follow. The app shows what you put in, what it is worth and the dividends it paid.=เพิ่มกองทุน หุ้น หรือทองที่ติดตาม แอปจะแสดงเงินที่ลง มูลค่าตอนนี้ และปันผลที่ได้
Funds, shares and dividends=กองทุน หุ้น และปันผล
Update value=อัปเดตมูลค่า
What is it worth now?=ตอนนี้มูลค่าเท่าไหร่
Value (baht)=มูลค่า (บาท)
Value set=บันทึกมูลค่าแล้ว
Value from {a}=มูลค่าเมื่อ {a}
in premiums a year, with life cover of #=เบี้ยต่อปี ทุนประกันชีวิต #
in premiums a year=เบี้ยต่อปี
in premiums a year.=เบี้ยต่อปี
Your policies=กรมธรรม์ของคุณ
Next @=ครั้งถัดไป @
# set aside=กันไว้แล้ว #
Policy name=ชื่อกรมธรรม์
What it covers=คุ้มครองอะไร
Premium (baht)=เบี้ย (บาท)
Premiums and cover=เบี้ยและความคุ้มครอง
It pays out up to (baht)=ทุนประกัน (บาท)
Cover ends on=คุ้มครองถึง
Cover ends @=คุ้มครองถึง @
Cover ended @=สิ้นสุดความคุ้มครอง @
Insurer, hotline or policy notes=บริษัท เบอร์ติดต่อ หรือโน้ต
No insurance yet=ยังไม่มีประกัน
Add insurance=เพิ่มประกัน
Change insurance=แก้ไขประกัน
Add each policy once. Its premium then shows in your bills, your payday plan and your 12 months.=เพิ่มกรมธรรม์ละครั้ง เบี้ยจะไปอยู่ในบิล แผนเงินเดือน และ 12 เดือนข้างหน้าให้เอง
Use these in your tax estimate?=ใช้ตัวเลขนี้ในประมาณการภาษีไหม
Use them=ใช้เลย
Your tax estimate now uses these=ประมาณการภาษีใช้ตัวเลขนี้แล้ว
Life # and health # a year. The estimate now has # and #.=ชีวิต # และสุขภาพ #2 ต่อปี ตอนนี้ประมาณการใช้ #3 และ #4
Upload a statement=อัปโหลดสเตทเมนต์
Upload statement=อัปโหลดสเตทเมนต์
Which card or account?=บัตรหรือบัญชีไหน
Choose the file=เลือกไฟล์
Reading…=กำลังอ่าน…
PDF, Excel or CSV from your bank=PDF, Excel หรือ CSV จากธนาคาร
The file is read on this device and never saved. You choose what to add before anything is recorded.=ไฟล์ถูกอ่านในเครื่องนี้และไม่ถูกเก็บ คุณเลือกเองว่าจะเพิ่มรายการไหน
Other ways=วิธีอื่น
Paste the rows=วางข้อความรายการ
Copied from a statement or a web page=คัดลอกจากสเตทเมนต์หรือหน้าเว็บ
Read a payment slip=อ่านสลิปโอนเงิน
One picture from your photos=เลือกรูปจากคลังภาพ
Try a made-up statement=ลองสเตทเมนต์ตัวอย่าง
For {a}=ของ {a}
Other file=ไฟล์อื่น
# new=ใหม่ # รายการ
Nothing to add=ไม่มีอะไรต้องเพิ่ม
Nothing new=ไม่มีรายการใหม่
# payments from @ to @. # were already recorded.=# รายการ ตั้งแต่ @ ถึง @2 บันทึกไว้แล้ว #2 รายการ
# payments from @ to @.=# รายการ ตั้งแต่ @ ถึง @2
Add these=เพิ่มรายการเหล่านี้
Choose a category=เลือกหมวด
In the app, but not on the statement=มีในแอป แต่ไม่มีในสเตทเมนต์
Check these. The amount may differ, or the shop never charged you.=ลองตรวจดู ยอดอาจไม่ตรง หรือร้านอาจไม่ได้ตัดเงิน
Add # payments, #=เพิ่ม # รายการ, #2
Add # payment, #=เพิ่ม # รายการ, #2
Add # payments=เพิ่ม # รายการ
Add # payment=เพิ่ม # รายการ
Adding…=กำลังเพิ่ม…
Nothing chosen=ยังไม่ได้เลือก
Show the # already recorded=ดู # รายการที่บันทึกแล้ว
Hide the # already recorded=ซ่อน # รายการที่บันทึกแล้ว
This file has a password=ไฟล์นี้มีรหัสผ่าน
That password did not work=รหัสผ่านไม่ถูกต้อง
Password=รหัสผ่าน
Your bank sets it, often your birth date or numbers from your ID card. The email with the statement says which. It is used once on this device and not saved.=ธนาคารเป็นคนตั้ง มักเป็นวันเกิดหรือเลขบัตรประชาชน ดูได้ในอีเมลที่ส่งสเตทเมนต์มา ใช้ครั้งเดียวในเครื่องนี้และไม่ถูกเก็บ
Rows=รายการ
Read=อ่าน
Each line needs a date and an amount.=แต่ละบรรทัดต้องมีวันที่และยอดเงิน
No payments were found. The file may use a layout the app does not know yet.=ไม่เจอรายการ ไฟล์อาจมีรูปแบบที่แอปยังไม่รู้จัก
That file could not be read. Try the CSV or Excel version, or paste the rows.=อ่านไฟล์นี้ไม่ได้ ลองแบบ CSV หรือ Excel หรือวางข้อความแทน
That PDF is a picture with no words in it. Paste the rows, or download the statement again from your bank.=PDF นี้เป็นรูปภาพ ไม่มีตัวอักษร วางข้อความแทน หรือดาวน์โหลดสเตทเมนต์ใหม่จากธนาคาร
That file is too large.=ไฟล์ใหญ่เกินไป
The PDF reader did not load. Check your connection and try again.=โหลดตัวอ่าน PDF ไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่
This statement is for {a}.=สเตทเมนต์นี้เป็นของ {a}
Add the card first.=เพิ่มบัตรก่อน
Then you can upload its statement here.=แล้วจึงอัปโหลดสเตทเมนต์ที่นี่ได้
Add a card or account first=เพิ่มบัตรหรือบัญชีก่อน
Reading the slip…=กำลังอ่านสลิป…
Slip=สลิป
Check the amount, then save.=ตรวจยอดแล้วกดบันทึก
This looks recorded already=เหมือนบันทึกไว้แล้ว
Add it anyway=เพิ่มอยู่ดี
No amount was found. Type it in instead.=ไม่เจอยอดเงิน พิมพ์เองได้เลย
That picture could not be opened.=เปิดรูปนี้ไม่ได้
In this demo every picture gives the same made-up slip.=ในตัวอย่างนี้ ทุกรูปจะได้สลิปสมมติใบเดียวกัน
Next 12 months=12 เดือนข้างหน้า
is your lowest point, on @=คือจุดต่ำสุด วันที่ @
Your free cash=เงินที่ใช้ได้
What if=ถ้าหาก
Try a change. Nothing is saved.=ลองเปลี่ยนดู ไม่มีการบันทึก
Buy something for (baht)=ซื้อของราคา (บาท)
On=วันที่
Spend more each month (baht)=ใช้เพิ่มต่อเดือน (บาท)
Pay rise, %=เงินเดือนขึ้น %
You can afford it.=จ่ายไหว
It works, but only just.=ไหว แต่เฉียดมาก
You would run out=เงินจะหมด
You would run out.=เงินจะหมด
Your lowest point would be #, on @.=จุดต่ำสุดจะเหลือ # วันที่ @
You would go under the # you want to keep on @.=จะต่ำกว่า # ที่อยากเก็บไว้ ในวันที่ @
Without the change=ถ้าไม่เปลี่ยน
Clear=ล้าง
Tax for #=ภาษีปี #
on # of income. An estimate for planning, not a filing.=จากรายได้ # เป็นการประมาณเพื่อวางแผน ไม่ใช่การยื่นจริง
Each extra # deducted saves #=ลดหย่อนเพิ่มทุก # ประหยัด #2
Your top rate is #%. This holds for the next #.=อัตราสูงสุดของคุณคือ #% ใช้ได้กับอีก #2 ถัดไป
Deductions=ค่าลดหย่อน
Employment expenses (50%, up to 100,000)=ค่าใช้จ่าย (50% ไม่เกิน 100,000)
Personal allowance=ลดหย่อนส่วนตัว
Social security=ประกันสังคม
Provident fund=กองทุนสำรองเลี้ยงชีพ
Life and health insurance=ประกันชีวิตและสุขภาพ
Other deductions=ลดหย่อนอื่น
By rate=ตามขั้นภาษี
Paid me back=จ่ายคืนแล้ว
Write it off=ไม่ทวงแล้ว
Will not pay back=ไม่จ่ายคืน
Nobody owes you=ไม่มีใครค้างคุณ
Open a payment and choose Split. Only your share then counts as spending.=เปิดรายการแล้วเลือกหาร ส่วนของคุณเท่านั้นที่นับเป็นรายจ่าย
Look=หน้าตา
Language=ภาษา
Dark=มืด
Light=สว่าง
Beach day=ชายหาดกลางวัน
Beach night=ชายหาดกลางคืน
Follow the phone=ตามเครื่อง
Light by day, dark by night=กลางวันสว่าง กลางคืนมืด
Reminders and planning=เตือนและวางแผน
Email reminders=เตือนทางอีเมล
Before bills and card bills are due=ก่อนบิลและบิลบัตรครบกำหนด
# days=# วัน
# day=# วัน
Tax estimate=ประมาณการภาษี
Pay and safe to spend=เงินเดือนและเงินที่ใช้ได้
Salary and paydays=เงินเดือนและวันจ่าย
The least to keep=เงินขั้นต่ำที่เก็บไว้
Sorting your records=จัดหมวดรายการ
Categories=หมวดหมู่
My names on transfers=ชื่อฉันตอนโอนเงิน
Bank emails and copies=อีเมลธนาคารและสำเนา
Bank emails=อีเมลธนาคาร
Checked {a}=ตรวจล่าสุด{a}
Save a copy now=บันทึกสำเนาตอนนี้
Weekly copy in Google Drive: {a}=สำเนารายสัปดาห์ใน Google Drive: {a}
Go back to a saved copy=ย้อนกลับไปใช้สำเนา
Open the Google Sheet=เปิด Google Sheet
Go back to this copy?=ย้อนกลับไปใช้สำเนานี้ไหม
Go back=ย้อนกลับ
just now=เมื่อสักครู่
# minutes ago=# นาทีก่อน
# minute ago=# นาทีก่อน
# hours ago=# ชั่วโมงก่อน
# hour ago=# ชั่วโมงก่อน
# days ago=# วันก่อน
# day ago=# วันก่อน
not yet=ยังไม่มี
The app emails you, and only you, at about 8:00 in the morning. You get one email before each payment is due and one more on the day if it is still not paid.=แอปจะส่งอีเมลหาคุณคนเดียวราว 8:00 น. ฉบับแรกก่อนครบกำหนด และอีกฉบับในวันครบกำหนดถ้ายังไม่จ่าย อีเมลเป็นภาษาอังกฤษ
How early=เตือนล่วงหน้า
What it will say=ข้อความที่จะส่ง
Spending=รายจ่าย
Income=รายรับ
# groups=# หมวดใหญ่
Tap a group to see what is inside.=แตะเพื่อดูหมวดย่อย
Add group=เพิ่มหมวดใหญ่
Add a group=เพิ่มหมวดใหญ่
Add inside=เพิ่มหมวดย่อย
Change group=แก้ไขหมวดใหญ่
Change category=แก้ไขหมวด
Nothing inside yet=ยังไม่มีหมวดย่อย
Name=ชื่อ
Under=อยู่ใต้
Add to {a}=เพิ่มใน {a}
Remove {a}=ลบ {a}
No records use it.=ไม่มีรายการใช้หมวดนี้
You have=คุณมี
Everything you own, less what you owe.=ทรัพย์สินทั้งหมด หักหนี้สิน
this month.=เดือนนี้
Free to spend=ใช้ได้
Set aside=กันไว้
Invested=ลงทุน
Invested and insured=ลงทุนและประกัน
You owe=หนี้สิน
For spending=บัญชีใช้จ่าย
# free=ใช้ได้ #
# in pockets=ในกระเป๋า #
Wallet=วอลเล็ต
Cash=เงินสด
Bank account=บัญชีธนาคาร
Cards=บัตร
Add card=เพิ่มบัตร
Add a card=เพิ่มบัตร
Add account=เพิ่มบัญชี
Add an account=เพิ่มบัญชี
# more for {a}=อีก # ได้ {a}
Still to pay=ยังต้องผ่อน
Add missing payments and check the rest=เพิ่มรายการที่ขาดและตรวจที่เหลือ
Which card should I use?=ใช้บัตรไหนดี
No card has cashback left for this.=ไม่มีบัตรไหนเหลือเงินคืนสำหรับหมวดนี้
Other things you own=ทรัพย์สินอื่น
Things you own=ทรัพย์สิน
Owed and owned=หนี้และทรัพย์สิน
Something you own=ทรัพย์สิน
Money you owe=หนี้สิน
To pay by @=จ่ายภายใน @
To pay=ต้องจ่าย
Nothing to pay=ไม่มียอดต้องจ่าย
Payments=รายการ
Pay this bill=จ่ายบิลนี้
I sent it=โอนแล้ว
I paid it=จ่ายแล้ว
Pay the card in the bank app=จ่ายบัตรในแอปธนาคาร
Money is in {a}=เงินอยู่ใน {a} แล้ว
# of this comes due after the next bill.=# ในยอดนี้ครบกำหนดหลังบิลหน้า
Yearly perks=สิทธิพิเศษรายปี
Yearly target=เป้าหมายรายปี
Spent in #=ใช้ในปี #
Reached=ครบแล้ว
# by @=# ภายใน @
Cashback this month=เงินคืนเดือนนี้
Full until next month=เต็มแล้วจนถึงเดือนหน้า
Card=บัตร
Shop or person (optional)=ร้านหรือคน (ไม่ใส่ก็ได้)
Between my accounts=ระหว่างบัญชีของฉัน
Transfer between my accounts=โอนระหว่างบัญชีของฉัน
Choose=เลือก
From which account?=จากบัญชีไหน
Into which account?=เข้าบัญชีไหน
Paid from which account?=จ่ายจากบัญชีไหน
Which of your accounts?=บัญชีไหนของคุณ
Type an amount first.=ใส่ยอดเงินก่อน
Choose a category.=เลือกหมวดก่อน
Choose two different accounts.=เลือกสองบัญชีที่ต่างกัน
Just {a}={a} (ไม่ระบุย่อย)
When=เมื่อ
Category=หมวด
Recorded=บันทึก
From a bank email=จากอีเมลธนาคาร
From a statement=จากสเตทเมนต์
By you=โดยคุณ
Note=โน้ต
Notes=โน้ต
# of # due, # left=ถึงกำหนด # จาก #2 งวด เหลือ #3
Split=หาร
Refund=คืนเงิน
Saved=บันทึกแล้ว
Deleted=ลบแล้ว
Removed=ลบแล้ว
Restored=ย้อนกลับแล้ว
No name=ไม่มีชื่อ
When it is due=กำหนดจ่าย
Repeats=ซ้ำ
Day of the month=วันที่
Month (yearly bills)=เดือน (บิลรายปี)
How it is paid=วิธีจ่าย
Category, so its payment ticks it off=หมวด เพื่อให้ติ๊กเองเมื่อจ่าย
None=ไม่มี
Paid from a pocket=จ่ายจากกระเป๋า
Amount (baht)=จำนวนเงิน (บาท)
Amount=จำนวนเงิน
Date=วันที่
Time=เวลา
Type=ประเภท
Account=บัญชี
Bank=ธนาคาร
Balance now (baht)=ยอดตอนนี้ (บาท)
Unpaid balance now (baht)=ยอดค้างบัตรตอนนี้ (บาท)
Nickname (or leave empty to show the last 4 digits)=ชื่อเล่น (เว้นว่างเพื่อแสดงเลข 4 ตัวท้าย)
Last digits shown in emails=เลขท้ายที่อยู่ในอีเมล
Last 5 digits of the account number=เลขบัญชี 5 ตัวท้าย
So bank emails find it=เพื่อให้อีเมลธนาคารหาเจอ
Used for=ใช้เพื่อ
Saving=ออม
Investing=ลงทุน
Day the bill is due=วันครบกำหนดบิล
Main spending target per year=เป้ายอดใช้จ่ายหลักต่อปี
Second target per year=เป้าที่สองต่อปี
What the target earns=ครบเป้าแล้วได้อะไร
What it earns=ได้อะไร
Cashback rate, %=อัตราเงินคืน %
Most you can get in a month (baht)=ได้คืนสูงสุดต่อเดือน (บาท)
Spent this year before tracking (baht)=ใช้ไปแล้วปีนี้ก่อนเริ่มใช้แอป (บาท)
Spent before this app=ใช้ก่อนเริ่มใช้แอป
Monthly salary before deductions (baht)=เงินเดือนก่อนหัก (บาท)
Paydays, such as 25 or 20, 5=วันเงินเดือนออก เช่น 25 หรือ 20, 5
Provident fund, % of salary=กองทุนสำรองเลี้ยงชีพ % ของเงินเดือน
After tax=หลังหักภาษี
What you can spend=เงินที่ใช้ได้
In your spending accounts=ในบัญชีใช้จ่าย
The least you want to keep=ขั้นต่ำที่อยากเก็บไว้
Card bills not covered yet=บิลบัตรที่ยังไม่มีเงินรอ
Bills before @=บิลก่อน @
In your pockets=ในกระเป๋า
Still to put in pockets=ยังต้องเติมกระเป๋า
Left until payday, @=เหลือถึงวันเงินเดือนออก @
Left until @=เหลือถึง @
That is # a day for # days.=เท่ากับวันละ # เป็นเวลา #2 วัน
Loading your records…=กำลังโหลดรายการ…
Your records did not load=โหลดรายการไม่สำเร็จ
Check your connection and open the page again.=ตรวจอินเทอร์เน็ตแล้วเปิดหน้านี้ใหม่
Not saved. Check your connection and try again.=บันทึกไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่
Not removed. Try again.=ลบไม่สำเร็จ ลองอีกครั้ง
Start with your accounts=เริ่มจากบัญชีของคุณ
Add your bank accounts, wallets and cash. New bank emails are then recorded for you.=เพิ่มบัญชีธนาคาร วอลเล็ต และเงินสด แล้วอีเมลธนาคารใหม่จะถูกบันทึกให้
Set up=ตั้งค่า
Your money, in one place=เงินของคุณ รวมไว้ที่เดียว
You=คุณ
The amount is not right.=ยอดเงินไม่ถูกต้อง
Give it a name.=ตั้งชื่อก่อน
That name is already used.=ชื่อนี้ถูกใช้แล้ว
It is still used by some records, so it was kept.=ยังมีรายการใช้อยู่ จึงไม่ได้ลบ
That record is not here any more.=ไม่มีรายการนี้แล้ว
The app is busy. Try again in a moment.=แอปกำลังทำงาน ลองใหม่อีกสักครู่
# percent=#%
@,=@
# policies=# กรมธรรม์
# policy=# กรมธรรม์
#% of this month’s spending=#% ของรายจ่ายเดือนนี้
#% back, with room for about # more this month.=คืน #% ใช้ได้อีกราว #2 เดือนนี้
Room for about # more=ใช้ได้อีกราว #
# records=# รายการ
# record=# รายการ
A condo, a car or gold=คอนโด รถ หรือทอง
Add {a}=เพิ่ม {a}
Change {a}=แก้ไข {a}
Add under {a}=เพิ่มใน {a}
Refund from {a}=คืนเงินจาก {a}
From: {a}=จาก: {a}
Into: {a}=เข้า: {a}
To: {a}=ไป: {a}
From the {a} pocket=จากกระเป๋า {a}
{a} (general)={a} (ทั่วไป)
{a} to {b}={a} ไป {b}
not chosen=ยังไม่เลือก
Add a bonus or other one-off income=เพิ่มโบนัสหรือรายรับครั้งเดียว
asset=ทรัพย์สิน
debt=หนี้สิน
account=บัญชี
card=บัตร
bill=บิล
pocket=กระเป๋า
insurance=ประกัน
installments=รายการผ่อน
one-off income=รายรับครั้งเดียว
promotion=โปรโมชัน
deductions=ค่าลดหย่อน
record=รายการ
Add it as a payment=เพิ่มเป็นรายการจ่าย
Add who was there. You are always included.=เพิ่มคนที่ไปด้วย คุณรวมอยู่แล้ว
Amount you owe (baht)=ยอดที่เป็นหนี้ (บาท)
Balance confirmed {a}.=ยืนยันยอดเมื่อ{a}
Change the balance to what you really have, and the difference is saved as spending.=แก้ยอดให้ตรงกับที่มีจริง ส่วนต่างจะบันทึกเป็นรายจ่าย
Bank or wallet name, as emails show it=ชื่อธนาคารหรือวอลเล็ตตามที่อยู่ในอีเมล
Card installments=ผ่อนผ่านบัตร
Change or count=แก้ไขหรือนับเงิน
Choose an account=เลือกบัญชี
Choose the month.=เลือกเดือน
Counts your salary, bills, installments, pockets and today’s card debt. Money already in pockets is left out. Everyday spending is counted only if you add it as a bill of the type “Living costs”.=นับเงินเดือน บิล งวดผ่อน กระเป๋า และหนี้บัตรวันนี้ ไม่รวมเงินที่อยู่ในกระเป๋าแล้ว ค่ากินอยู่จะนับเมื่อเพิ่มเป็นบิลประเภท “ค่ากินอยู่”
Day it is due=วันครบกำหนด
Different last payday in December=วันเงินเดือนออกรอบสุดท้ายของเดือนธันวาคม
Dividends so far=ปันผลที่ได้แล้ว
Earned so far=ได้แล้ว
Everyday spending=รายจ่ายประจำวัน
First year at this salary=ปีแรกของเงินเดือนนี้
{a} went up the most, by={a} เพิ่มขึ้นมากที่สุด
{a} went down the most, by={a} ลดลงมากที่สุด
From whom (optional)=จากใคร (ไม่ใส่ก็ได้)
From your salary=จากเงินเดือน
Funds and others=กองทุนและอื่น ๆ
Gain=กำไร
Health insurance premiums=เบี้ยประกันสุขภาพ
Life insurance premiums=เบี้ยประกันชีวิต
Health insurance=ประกันสุขภาพ
Life insurance=ประกันชีวิต
I could not read this email=แอปอ่านอีเมลนี้ไม่ได้
In @ you spent=ใน@ คุณใช้ไป
So far in @ you have spent=ใน@ จนถึงตอนนี้ คุณใช้ไป
Its bill=บิลของกระเป๋า
{a}, baht={a} (บาท)
Made-up records. Nothing you change is kept.=ข้อมูลสมมติ สิ่งที่แก้จะไม่ถูกเก็บ
Pretend a bank email arrived=ลองรับอีเมลธนาคาร
Main=หลัก
Month it is due=เดือนที่ครบกำหนด
Monthly salary before that year (baht)=เงินเดือนก่อนปีนั้น (บาท)
Moved to=ย้ายไป
Name of a person=ชื่อคน
Names=ชื่อ
No cashback here, but it is # from {a}.=ไม่มีเงินคืน แต่อีก # จะได้ {a}
Not set=ยังไม่ตั้ง
One spelling on each line, in Thai and English.=บรรทัดละหนึ่งแบบ ทั้งไทยและอังกฤษ
Paid little by little=ทยอยจ่าย
Paid to=จ่ายให้
Paid to or from=จ่ายให้หรือรับจาก
Paydays=วันเงินเดือนออก
{a}, part # of #={a} งวดที่ # จาก #2
Salary before=เงินเดือนก่อนหน้า
Sample perk, not a real card offer.=สิทธิพิเศษสมมติ ไม่ใช่ของบัตรจริง
Free lounge visit=เข้าเลานจ์ฟรี
free lounge visit=เข้าเลานจ์ฟรี
Free yearly fee=ฟรีค่าธรรมเนียมรายปี
free yearly fee=ฟรีค่าธรรมเนียมรายปี
Save split=บันทึกการหาร
See pockets=ดูกระเป๋า
See the report=ดูรายงาน
Settles all #.=ครบทั้ง #
Show every account=แสดงทุกบัญชี
Social security per month=ประกันสังคมต่อเดือน
Spending reached # by day #. The month before was # by the same day.=ใช้ไป # ถึงวันที่ #2 เดือนก่อนใช้ไป #3 ในช่วงเดียวกัน
Spent this month=ใช้ไปเดือนนี้
Split #=หาร #
Summary=สรุป
your # limit=จากงบ #
Taxed amount=เงินได้สุทธิ
That is=ซึ่ง
your # limit.=จากงบ #
of your # limit=จากงบ #
The app has now=ในแอปมี
The least to keep in your accounts (baht)=เงินขั้นต่ำที่เก็บไว้ในบัญชี (บาท)
The money stays in=เงินอยู่ใน
The statement says=ในสเตทเมนต์มี
The total=ยอดรวม
Transfers to these names are your own=โอนไปชื่อเหล่านี้ถือเป็นของคุณ
Type a nickname or the last digits.=ใส่ชื่อเล่นหรือเลขท้าย
Uses the published # rules. Check the Thai ESG deduction before counting on it for later years.=ใช้เกณฑ์ปี # ที่ประกาศแล้ว ตรวจสิทธิ Thai ESG ก่อนวางแผนปีถัดไป
What is left=ที่เหลือ
What it needs=ต้องใช้
When you pay=เมื่อจ่าย
Where=ที่ไหน
Year of that amount=ปีของยอดนั้น
Yearly bonus=โบนัสประจำปี
You moved=คุณโอน
into savings and card accounts.=เข้าบัญชีออมและบัญชีสำหรับบัตร
into savings.=เข้าบัญชีออม
You pay=คุณจ่าย
You put in=คุณลงเงิน
Your biggest payment was {a},=รายการใหญ่ที่สุดคือ {a}
Your free cash over the next 12 months. The lowest point is # on @.=เงินที่ใช้ได้ใน 12 เดือนข้างหน้า จุดต่ำสุดคือ # วันที่ @
came in, so you kept=เข้ามา จึงเหลือ
came in, so you spent=เข้ามา จึงใช้
than you received.=กว่าที่รับมา
, or #% of it.= หรือ #%
never=ยังไม่เคย
than in @.=กว่า@
than @.=กว่า@
# to #=# ถึง #2
# is free and # is in pockets.=ใช้ได้ # และอยู่ในกระเป๋า #2
# spent this month of your # limit=เดือนนี้ใช้ไป # จากงบ #2
# spent this month, over your # limit=เดือนนี้ใช้ไป # เกินงบ #2
# a year=ปีละ #
# owed=ค้าง #
# a day=วันละ #
▲ # more=▲ มากขึ้น #
▼ # less=▼ น้อยลง #
@, # payments=@ จ่าย # ครั้ง
Cash withdrawal=ถอนเงินสด
split=การหาร
plan=การผ่อน
category=หมวด
Add {a}, #=เพิ่ม {a}, #
{a} is due {b}={a} ครบกำหนด{b}
{a}: #, due {b}.={a}: # ครบกำหนด{b}
If you have already paid, tick it off in the app.=ถ้าจ่ายแล้ว ติ๊กในแอปได้เลย
Send # more to {a} first.=โอนเพิ่ม # ไป {a} ก่อน
The money is ready in {a}.=เงินพร้อมแล้วใน {a}
The money is ready in your {a} pocket.=เงินพร้อมแล้วในกระเป๋า {a}
Your {a} pocket has only #.=กระเป๋า {a} มีแค่ #
# payments are due soon=มี # รายการใกล้ครบกำหนด
Add a card first=เพิ่มบัตรก่อน
Add an account first=เพิ่มบัญชีก่อน
Add your salary and bills, and they show here before they are due.=เพิ่มเงินเดือนและบิล แล้วจะขึ้นที่นี่ก่อนถึงกำหนด
Bank message=ข้อความจากธนาคาร
Card bill=บิลบัตร
Fee=ค่าธรรมเนียม
From bills you split=จากบิลที่หารกัน
Give each person a share.=ใส่ส่วนของแต่ละคน
Into your pockets=เข้ากระเป๋า
It was made on @ and has # records.=ทำเมื่อ @ มี # รายการ
Everything recorded since then is replaced.=รายการที่บันทึกหลังจากนั้นจะถูกแทนที่
Save a copy of today’s records first if you may need them.=ถ้าอาจต้องใช้ ให้บันทึกสำเนาของวันนี้ก่อน
Left as it is=ไม่ได้เปลี่ยนอะไร
Matched to {a}=จับคู่กับ {a}
Money=เงิน
More each month=เพิ่มต่อเดือน
Move or remove the # under {a} first.=ย้ายหรือลบ # หมวดย่อยใน {a} ก่อน
Names saved=บันทึกชื่อแล้ว
No copy was made. Try again.=ทำสำเนาไม่สำเร็จ ลองอีกครั้ง
Not split further=ไม่แบ่งย่อย
Nothing coming up=ยังไม่มีอะไรจะมาถึง
Nothing yet=ยังไม่มี
One big purchase=ซื้อของชิ้นใหญ่
Paid back or refund=จ่ายคืนหรือคืนเงิน
Payments not recorded=รายการที่ไม่ได้บันทึก
Removed. Its past records are kept.=ลบแล้ว รายการเก่ายังอยู่
Saved as your own transfer=บันทึกเป็นการโอนของคุณเองแล้ว
Saved. # was added as spending under Other.=บันทึกแล้ว เพิ่ม # เป็นรายจ่ายในหมวดอื่น ๆ
Saved. # counts as your spending.=บันทึกแล้ว นับเป็นรายจ่ายของคุณ #
Saved. New payments to {a} will use {b}.=บันทึกแล้ว ครั้งต่อไป {a} จะเข้าหมวด {b}
Saved. The balance matches now.=บันทึกแล้ว ยอดตรงกันแล้ว
Saved. The refund lowers that spending.=บันทึกแล้ว ยอดคืนจะหักจากรายจ่ายนั้น
Saved into {a}.=บันทึกเข้า {a} แล้ว
# extra is saved as a gift.=ส่วนเกิน # บันทึกเป็นของขวัญ
# is still owed.=ยังค้างอีก #
See that record=ดูรายการนั้น
See why=ดูเหตุผล
Someone who paid back cannot be taken out.=เอาคนที่จ่ายคืนแล้วออกไม่ได้
That file is not a backup from this app.=ไฟล์นี้ไม่ใช่สำเนาจากแอปนี้
The rest now counts as your spending.=ส่วนที่เหลือนับเป็นรายจ่ายของคุณแล้ว
The shares are more than the payment.=ส่วนแบ่งรวมกันเกินยอดจ่าย
This payment=รายการนี้
Ticked by you=คุณติ๊กเอง
Unknown=ไม่ทราบ
Unknown account=ไม่ทราบบัญชี
You own=คุณมี
Money you put in=เงินที่ลงไป
Choose a different account.=เลือกบัญชีอื่น
Choose the account that holds the money.=เลือกบัญชีที่เก็บเงิน
Choose a pocket and an amount.=เลือกกระเป๋าและใส่ยอดเงิน
That payment is already recorded.=รายการนี้บันทึกแล้ว
That picture is too large.=รูปใหญ่เกินไป
That date cannot be read.=อ่านวันที่ไม่ได้
Type how much came back.=ใส่ยอดที่ได้คืน
its yearly perk=สิทธิพิเศษรายปี
its yearly target=เป้าหมายรายปี
the least to keep=เงินขั้นต่ำที่เก็บไว้
#:# to #:#=#:#2 ถึง #3:#4
today #:#=วันนี้ #:#2
@ #:#=@ #:#2
, with # day to go.= เหลืออีก # วัน
, with # days to go.= เหลืออีก # วัน
# payment on @. # was already recorded.=# รายการ วันที่ @ บันทึกไว้แล้ว
# payment on @.=# รายการ วันที่ @
# payments from @ to @. # was already recorded.=# รายการ ตั้งแต่ @ ถึง @2 บันทึกไว้แล้ว #2 รายการ
# added=เพิ่มแล้ว # รายการ
# added.=เพิ่มแล้ว # รายการ
# added. # still need a category=เพิ่มแล้ว # รายการ ยังต้องเลือกหมวด #2 รายการ
# added. # still needs a category=เพิ่มแล้ว # รายการ ยังต้องเลือกหมวด #2 รายการ
# is set aside.=กันไว้ # แล้ว
Filed under {a}=เข้าหมวด {a} แล้ว
an account to choose=บัญชีที่ต้องเลือก
from {a}=จาก {a}
refund=เงินคืน
an installment=งวดผ่อน
# paid back=คืนแล้ว #
Due on @.=ครบกำหนด @
Due @.=ครบกำหนด @
You have #=คุณมี #
In # accounts and wallets=ใน # บัญชีและวอลเล็ต
In # account=ใน # บัญชี
Net worth=ทรัพย์สินสุทธิ
Asset=สินทรัพย์
Account type=ประเภทบัญชี
Personal=บุคคล
Nominal=รายรับรายจ่าย
Real=ทรัพย์สิน
You own {a} and owe {b}.=คุณมี {a} และค้างจ่าย {b}
Everything you own and are owed, less what you owe.=ทุกอย่างที่คุณมีและที่คนอื่นค้างคุณ หักด้วยที่คุณค้างจ่าย
Your money at banks and wallets, people who owe you, and what you owe.=เงินของคุณที่ธนาคารและวอลเล็ต คนที่ค้างคุณ และที่คุณค้างจ่าย
Money you received and spent. It explains why your net worth moved, and is not part of it.=เงินที่คุณรับและจ่าย บอกว่าทรัพย์สินสุทธิเปลี่ยนเพราะอะไร แต่ไม่นับรวมในนั้น
Things with a value of their own: cash, investments and what you own.=สิ่งที่มีมูลค่าในตัวเอง เช่น เงินสด การลงทุน และของที่คุณมี
Banks and wallets=ธนาคารและวอลเล็ต
People who owe you=คนที่ค้างคุณ
Credit cards=บัตรเครดิต
Loans=เงินกู้
Add money you owe=เพิ่มเงินที่คุณค้างจ่าย
This year=ปีนี้
Received=รับ
Spent=จ่าย
Nothing received yet.=ยังไม่มีเงินเข้า
Nothing spent yet.=ยังไม่มีรายจ่าย
Open the spending report=ดูรายงานการใช้จ่าย
Add a condo, a car or gold=เพิ่มคอนโด รถ หรือทอง
Add your accounts=เพิ่มบัญชีของคุณ
to see what you can spend a day=เพื่อดูว่าใช้ได้วันละเท่าไร
This phone=โทรศัพท์เครื่องนี้
Your phone=โทรศัพท์ของคุณ
Disconnect=ยกเลิกการเชื่อมต่อ
Disconnected=ยกเลิกการเชื่อมต่อแล้ว
Disconnect this phone=ยกเลิกการเชื่อมต่อเครื่องนี้
Disconnect this phone?=ยกเลิกการเชื่อมต่อเครื่องนี้ไหม
Removes its key and your last records from it=ลบกุญแจและรายการล่าสุดออกจากเครื่อง
Connect a phone=เชื่อมต่อโทรศัพท์
Opens the app without the white bar=เปิดแอปแบบไม่มีแถบขาว
Last used @=ใช้ล่าสุด @
Do this on the phone. The code works once, for 15 minutes.=ทำบนโทรศัพท์ รหัสใช้ได้ครั้งเดียว ภายใน 15 นาที
Tap Copy the code.=แตะ คัดลอกรหัส
Tap Open the page, then Share, then Add to Home Screen.=แตะ เปิดหน้าแอป แล้วแตะ แชร์ แล้วเลือก เพิ่มไปยังหน้าจอโฮม
Open the new icon. If it asks for the code, tap Paste.=เปิดไอคอนใหม่ ถ้าแอปถามหารหัส ให้แตะ วาง
Copy the code=คัดลอกรหัส
Copied=คัดลอกแล้ว
Open the page=เปิดหน้าแอป
It can no longer open your records. You can connect it again later.=เครื่องนี้จะเปิดรายการของคุณไม่ได้อีก เชื่อมต่อใหม่ภายหลังได้
Your records stay safe in Google. You need a new code to connect it again.=รายการของคุณยังอยู่ใน Google ต้องใช้รหัสใหม่ถ้าจะเชื่อมต่ออีกครั้ง
Cash and savings=เงินสดและเงินฝาก
Locked savings=เงินออมระยะยาว
Property=อสังหาริมทรัพย์
Things you use=ของใช้ส่วนตัว
Bank accounts=บัญชีธนาคาร
Fixed deposit=เงินฝากประจำ
Fixed deposits=เงินฝากประจำ
Wallets=วอลเล็ต
Funds=กองทุนรวม
Thai stocks=หุ้นไทย
Foreign stocks=หุ้นต่างประเทศ
Bonds=พันธบัตรและหุ้นกู้
Gold=ทองคำ
Crypto=คริปโต
Other investments=การลงทุนอื่น
RMF=RMF
SSF=SSF
Thai ESG=Thai ESG
Savings insurance=ประกันสะสมทรัพย์
Other locked savings=เงินออมอื่น
Condo=คอนโด
House=บ้าน
Land=ที่ดิน
Other property=อสังหาริมทรัพย์อื่น
Electronics=อุปกรณ์อิเล็กทรอนิกส์
Jewellery and watches=เครื่องประดับและนาฬิกา
Other things=ของอื่น
You own # and owe #.=คุณมี # และเป็นหนี้ #2
You own #, are owed # and owe #.=คุณมี # มีคนค้างคุณ #2 และเป็นหนี้ #3
Money owed=เงินค้างชำระ
1 thing has no category yet=มี 1 รายการที่ยังไม่มีหมวด
# things have no category yet=มี # รายการที่ยังไม่มีหมวด
Choose once, and each one goes into the right group.=เลือกครั้งเดียว แล้วแต่ละรายการจะไปอยู่กลุ่มที่ถูกต้อง
Choose categories=เลือกหมวด
What you own=สิ่งที่คุณมี
What you owe=สิ่งที่คุณเป็นหนี้
Cards and loans=บัตรและเงินกู้
Counted in your net worth=นับรวมในความมั่งคั่งสุทธิ
#%, ready now=#% ใช้ได้ทันที
#%, takes a few days=#% ใช้เวลาไม่กี่วัน
#%, locked for now=#% ยังถอนไม่ได้
#%, slow to sell=#% ขายได้ช้า
<#%, ready now=<#% ใช้ได้ทันที
<#%, takes a few days=<#% ใช้เวลาไม่กี่วัน
<#%, locked for now=<#% ยังถอนไม่ได้
<#%, slow to sell=<#% ขายได้ช้า
See Personal, Nominal and Real=ดูแบบบุคคล รายรับรายจ่าย และทรัพย์สิน
By account type=ตามประเภทบัญชี
Add your accounts, investments and things you own, and see your net worth.=เพิ่มบัญชี การลงทุน และของที่คุณมี แล้วดูความมั่งคั่งสุทธิ
Add something you own=เพิ่มสิ่งที่คุณมี
Money you can use today.=เงินที่ใช้ได้วันนี้
You could sell these in a few days.=ขายได้ภายในไม่กี่วัน
Kept until the rules of each one let you take it out.=เก็บไว้จนกว่าเงื่อนไขของแต่ละรายการจะให้ถอนได้
Selling usually takes months.=การขายมักใช้เวลาหลายเดือน
Often worth less than you paid.=มูลค่ามักต่ำกว่าราคาที่ซื้อ
Add locked savings=เพิ่มเงินออมระยะยาว
Add a property=เพิ่มอสังหาริมทรัพย์
Add something you use=เพิ่มของใช้
See gains and dividends=ดูกำไรและเงินปันผล
Accounts below zero=บัญชีที่ติดลบ
You owe nothing=คุณไม่มีหนี้
Add a loan here. Card bills show up by themselves.=เพิ่มเงินกู้ที่นี่ ส่วนยอดบัตรจะแสดงเอง
Asset categories=หมวดทรัพย์สิน
Investments, property and things=การลงทุน อสังหาริมทรัพย์ และของใช้
Bank accounts, wallets and cash sort themselves.=บัญชีธนาคาร วอลเล็ต และเงินสดจัดหมวดให้เอง
Add to Investments=เพิ่มในการลงทุน
Add to Locked savings=เพิ่มในเงินออมระยะยาว
Add to Property=เพิ่มในอสังหาริมทรัพย์
Add to Things you use=เพิ่มในของใช้ส่วนตัว
Value now (baht)=มูลค่าตอนนี้ (บาท)
Choose another category for {a} first.=เลือกหมวดอื่นให้ {a} ก่อน
# things to do=# เรื่องที่ต้องทำ
# thing to do=# เรื่องที่ต้องทำ
Nothing to do today=วันนี้ไม่มีอะไรต้องทำ
It shows here when something needs you=ถ้ามีเรื่องต้องทำ จะขึ้นตรงนี้
Coming up=กำลังจะมาถึง
Lowest point #=ต่ำสุด #
On @, above the # you keep=วันที่ @ ยังมากกว่า # ที่ตั้งใจเก็บไว้
On @, under the # you keep=วันที่ @ ต่ำกว่า # ที่ตั้งใจเก็บไว้
On @=วันที่ @
You run out on @=เงินจะหมดวันที่ @
Short by # at the worst point=ขาดมากสุด #
Sent=โอนแล้ว
Paid=จ่ายแล้ว
Answer=ตอบ
See=ดู
Answer # question=ตอบ # คำถาม
Answer # questions=ตอบ # คำถาม
Take # from the {a} pocket?=หัก # จากกระเป๋า{a}ไหม
You paid {a} {b}=จ่าย{a} {b}
Read {a} in short=อ่านสรุปเดือน{a}
# payment added from email today=วันนี้เพิ่มจากอีเมล # รายการ
# payments added from email today=วันนี้เพิ่มจากอีเมล # รายการ
Set aside #=กันไว้ #
Pay {a}=จ่าย{a}
{a} bill=บิล {a}
due @=ครบกำหนด @
due today=ครบกำหนดวันนี้
due tomorrow=ครบกำหนดพรุ่งนี้
due in # days=ครบกำหนดในอีก # วัน
# day late=ช้า # วัน
The app was not sure about them=แอปไม่แน่ใจว่าเป็นค่าอะไร
iPhone Shortcut=คำสั่งลัด iPhone
Add payments from alerts or your screen=เพิ่มรายการจากแจ้งเตือนหรือหน้าจอ
Add payments without typing=เพิ่มรายการโดยไม่ต้องพิมพ์
Your iPhone can pass on bank alerts, or read a payment from your screen. First the app makes a private link. It can only add payments, never read your records.=iPhone ส่งแจ้งเตือนธนาคารให้แอป หรืออ่านยอดจากหน้าจอได้ แอปจะสร้างลิงก์ส่วนตัวก่อน ลิงก์นี้เพิ่มรายการได้เท่านั้น อ่านข้อมูลของคุณไม่ได้
Make my link=สร้างลิงก์
Screen=หน้าจอ
Double-tap the back of your iPhone on a payment screen, and the app reads the amount.=แตะหลัง iPhone สองครั้งที่หน้าจ่ายเงิน แล้วแอปจะอ่านยอดให้
Copy your link=คัดลอกลิงก์ของคุณ
Copy the link=คัดลอกลิงก์
Start a new shortcut=สร้างคำสั่งลัดใหม่
Open Shortcuts=เปิดแอปคำสั่งลัด
Open this page on your iPhone to do this with one tap.=เปิดหน้านี้บน iPhone เพื่อทำด้วยการแตะครั้งเดียว
Press play once and allow the connection=กดเล่นหนึ่งครั้งแล้วอนุญาตการเชื่อมต่อ
Turn the automation on=เปิดใช้การทำงานอัตโนมัติ
Connected=เชื่อมต่อแล้ว
Nothing received yet=ยังไม่ได้รับข้อมูล
Press play in the shortcut, then come back here=กดเล่นในคำสั่งลัด แล้วกลับมาที่นี่
You check each one before it is saved.=คุณตรวจทุกรายการก่อนบันทึก
Clear purchases are saved at once. Anything unclear waits on Home for your answer. Codes and passwords are never kept.=รายการที่ชัดเจนจะบันทึกทันที รายการที่ไม่ชัดเจนจะรอคำตอบที่หน้าหลัก ไม่เก็บรหัสใด ๆ
Turn off and remove the link=ปิดและลบลิงก์
Turn off the shortcut?=ปิดคำสั่งลัดไหม
The link stops working. Your payments stay.=ลิงก์จะใช้ไม่ได้ รายการของคุณยังอยู่
Turn off=ปิด
Is this a payment?=นี่คือการจ่ายเงินไหม
Your screen=หน้าจอของคุณ
Each time {a} sends an alert, the payment is added by itself.=ทุกครั้งที่ {a} แจ้งเตือน แอปจะเพิ่มรายการให้เอง
Search and add=ค้นหาแล้วเพิ่ม
, then= แล้ว
Under Automation, add=ในหมวดการทำงานอัตโนมัติ เพิ่ม
and choose the {a} app=แล้วเลือกแอป {a}
, then paste the link= แล้ววางลิงก์
Open its arrow and set Method to=กดลูกศรของมัน แล้วตั้ง Method เป็น
Tap=แตะ
. Type= พิมพ์
as the name, and choose=เป็นชื่อ แล้วเลือก
, as the value= เป็นค่า
as the value=เป็นค่า
In iPhone Settings, open Accessibility, Touch, Back Tap, Double Tap, and choose your shortcut=ในการตั้งค่า iPhone เปิด การช่วยการเข้าถึง, สัมผัส, แตะด้านหลัง, แตะสองครั้ง แล้วเลือกคำสั่งลัดของคุณ
Last heard {a}=ได้รับล่าสุด {a}
Never counts as spending=ไม่นับเป็นรายจ่าย
`;
const LANG = (() => {
  const MO = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "), LONG = "January February March April May June July August September October November December".split(" ");
  const SH = "ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.".split(" "), LO = "มกราคม กุมภาพันธ์ มีนาคม เมษายน พฤษภาคม มิถุนายน กรกฎาคม สิงหาคม กันยายน ตุลาคม พฤศจิกายน ธันวาคม".split(" ");
  const WD = { Sunday: "วันอาทิตย์", Monday: "วันจันทร์", Tuesday: "วันอังคาร", Wednesday: "วันพุธ", Thursday: "วันพฤหัสบดี", Friday: "วันศุกร์", Saturday: "วันเสาร์" };
  const M = `(?:${LONG.join("|")}|${MO.join("|")})`, W = `(?:${Object.keys(WD).join("|")})`;
  const DATE = `(?:(?:${W},? )?\\d{1,2} ${M}(?: \\d{4}| \\d{2}:\\d{2})?|\\d{1,2}-${M}-\\d{2}|${M} \\d{4}|${W}|${M})\\b`, NUM = "[+−-]?฿?\\d[\\d,]*(?:\\.\\d+)?";
  const date = (s) => s.replace(new RegExp(`\\b${W}\\b`, "g"), (d) => WD[d]).replace(new RegExp(`-(${M})-(\\d{2})`), (_, m, y) => ` ${SH[MO.indexOf(m)]} ${(+y + 43) % 100}`).replace(new RegExp(`\\b${M}\\b`), (m) => MO.includes(m) ? SH[MO.indexOf(m)] : LO[LONG.indexOf(m)]).replace(/\b(20\d\d)\b/, (y) => +y + 543).replace(", ", "ที่ ");
  const exact = new Map(), shapes = [];
  const load = () => THAI.trim().split("\n").forEach((l) => {
    const i = l.indexOf("="), en = l.slice(0, i), th = l.slice(i + 1); if (i < 1) return;
    if (!/[#@]|\{[ab]\}/.test(en)) return void exact.set(en, th);
    const kinds = []; shapes.push({ th, kinds, re: new RegExp("^" + en.split(/(#|@|\{[ab]\})/).map((p) => p === "#" ? (kinds.push("#"), `(${NUM})`) : p === "@" ? (kinds.push("@"), `(${DATE})`) : /^\{[ab]\}$/.test(p) ? (kinds.push(p), "(.+?)") : p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("") + "$"), any: /\{/.test(en) ? 1 : 0, len: en.length });
  });
  const known = new Map(), missing = new Set();
  function one(s) {                                                          // null when the words are not known
    if (!exact.size) { load(); shapes.sort((a, b) => a.any - b.any || b.len - a.len); }
    if (exact.has(s)) return exact.get(s);
    if (new RegExp(`^${DATE}$`).test(s)) return date(s);
    for (const p of shapes) {
      const m = s.match(p.re); if (!m || m.slice(1).some((x) => /[.?] [A-Z฿]|[a-z.], /.test(x))) continue;
      const got = {}; p.kinds.forEach((k, i) => (got[k] ??= []).push(k === "@" ? date(m[i + 1]) : k === "#" ? (/^20\d\d$/.test(m[i + 1]) ? String(+m[i + 1] + 543) : m[i + 1]) : say(m[i + 1])));
      return p.th.replace(/\{[ab]\}|[#@]([2-9]?)/g, (x, n) => x[0] === "{" ? got[x][0] : got[x[0]][(n || 1) - 1]);
    }
    for (const cut of [/(?<=[.?]) (?=[A-Z฿])/, ", "]) {
      const l = s.split(cut); if (l.length < 2) continue;
      const t = l.map((x) => one(x) ?? (/[A-Za-z]{2}/.test(x) ? null : x)); if (t.some((x) => x !== null)) return t.map((x, i) => x ?? l[i]).join(cut === ", " ? ", " : " ");
    }
    if (/[^.]\.$/.test(s)) return one(s.slice(0, -1));
    return null;
  }
  function say(text) {
    if (!/[A-Za-z]{2}/.test(text)) return text;
    if (known.has(text)) return known.get(text);
    const s = text.replace(/\s+/g, " ").trim(), t = one(s), out = t === null ? text : (/^\s/.test(text) ? " " : "") + t + (/\s$/.test(text) ? " " : "");
    if (t === null) missing.add(s); if (known.size > 4000) known.clear(); known.set(text, out); return out;
  }
  const was = new WeakMap(), ATTR = ["placeholder", "aria-label", "label"]; let on = false;
  const text = (n) => { const w = was.get(n); if (w && w.th === n.data) return; if (n.parentNode?.closest?.("style,script,textarea,[data-raw]")) return; const th = n.parentNode?.dataset?.th || say(n.data); if (th !== n.data) { was.set(n, { en: n.data, th }); n.data = th; } };
  const attrs = (e) => ATTR.forEach((a) => { const v = e.getAttribute(a); if (!v) return; const w = was.get(e)?.[a]; if (w && w.th === v) return; const th = say(v); if (th !== v) { was.set(e, { ...was.get(e), [a]: { en: v, th } }); e.setAttribute(a, th); } });
  const walk = (n, f, g) => { if (n.nodeType === 3) return f(n); if (n.nodeType !== 1) return; const w = document.createTreeWalker(n, 5); let x = n; do x.nodeType === 3 ? f(x) : g(x); while ((x = w.nextNode())); };
  const eye = new MutationObserver((l) => l.forEach((m) => m.type === "childList" ? m.addedNodes.forEach((n) => walk(n, text, attrs)) : m.type === "characterData" ? text(m.target) : attrs(m.target)));
  return {
    say, missing,
    set(l) {
      if ((l === "th") === on) return; on = l === "th"; document.documentElement.lang = on ? "th" : "en";
      if (on) { walk(document.body, text, attrs); eye.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR }); }
      else { eye.disconnect(); walk(document.body, (n) => { const w = was.get(n); if (w && w.th === n.data) n.data = w.en; }, (e) => { const w = was.get(e); if (w) ATTR.forEach((a) => w[a] && e.getAttribute(a) === w[a].th && e.setAttribute(a, w[a].en)); }); }
    },
  };
})();
// Due dates, installments and reminders. The screens and the email reminders both use this file, so they always agree.
// Dates are plain "2026-12-30" text, always the date in Bangkok.
const DUE = (() => {
  const num = (v) => Number(v) || 0, r2 = (v) => Math.round((v + Number.EPSILON) * 100) / 100, pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()), D = (s) => { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  const day = (y, m, d) => new Date(y, m, Math.min(d, new Date(y, m + 1, 0).getDate())), days = (a, b) => Math.round((D(b) - D(a)) / 864e5);
  const MONTH = 'January February March April May June July August September October November December'.split(' ');
  const baht = (v) => '฿' + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(r2(v)) ? 0 : 2, maximumFractionDigits: 2 });
  const say = (s, today) => { const n = days(today, s); return n === 0 ? 'today' : n === 1 ? 'tomorrow' : 'on ' + D(s).getDate() + ' ' + MONTH[D(s).getMonth()]; };

  // A purchase in equal parts. The last part takes the leftover satang.
  const parts = (amount, months) => { const x = Math.floor(amount / months * 100) / 100; return Array.from({ length: months }, (_, i) => i === months - 1 ? r2(amount - x * (months - 1)) : x); };
  const plan = (p, amount, dueDay) => { const f = D(p.first); return parts(amount, num(p.months)).map((a, i) => ({ n: i + 1, amount: a, date: iso(day(f.getFullYear(), f.getMonth() + i, num(dueDay) || f.getDate())) })); };
  const nextDue = (today, dueDay) => { if (!num(dueDay)) return null; const n = D(today), x = iso(day(n.getFullYear(), n.getMonth(), num(dueDay))); return x >= today ? x : iso(day(n.getFullYear(), n.getMonth() + 1, num(dueDay))); };
  // What is on a card but only falls due after its next bill.
  const later = (rows, today, dueDay) => { const n = D(today), to = nextDue(today, dueDay) || iso(new Date(n.getFullYear(), n.getMonth(), n.getDate() + 30)); return r2(rows.filter((r) => r.date > to).reduce((a, r) => a + r.amount, 0)); };

  // A payment in the bill's category, near its date and about its size, marks that bill as paid.
  function hits(bills, tx, today) {
    const n = D(today), list = [], pairs = [], out = {}, used = new Set();
    for (const b of bills) if (b.category_id) for (let k = -3; k <= 1; k++) { const c = new Date(n.getFullYear(), n.getMonth() + k, 1); if (b.every !== 'year' || num(b.month) === c.getMonth() + 1) list.push([b, iso(day(c.getFullYear(), c.getMonth(), num(b.day) || 1))]); }
    for (const [b, d] of list) for (const t of tx) if (t.kind === 'out' && t.category_id === b.category_id) { const far = Math.abs(days(d, t.date)), off = Math.abs(t.amount - num(b.amount)) / (num(b.amount) || 1); if (far <= 12 && off <= .35) pairs.push([far / 12 + off * 2, b.id + '_' + d, t]); }
    for (const [, k, t] of pairs.sort((a, b) => a[0] - b[0])) if (!out[k] && !used.has(t.id)) { out[k] = t; used.add(t.id); }
    return out;
  }
  // Everything to remind about between today and "ahead" days from now.
  // cards: { id, name, due, owed (this bill only), own: { name, balance } }. ticks: the bills ticked by hand.
  function soon(today, ahead, { bills, cards, tx, ticks, pockets }) {
    const n = D(today), end = iso(new Date(n.getFullYear(), n.getMonth(), n.getDate() + ahead)), paid = hits(bills, tx, today), out = [];
    const done = (k) => { const m = ticks.find((i) => i.key === k); return m ? !m.no : !!paid[k]; };
    for (const b of bills) if (b.group !== 'Living') for (let k = 0; k <= 1; k++) {
      const c = new Date(n.getFullYear(), n.getMonth() + k, 1), d = iso(day(c.getFullYear(), c.getMonth(), num(b.day) || 1)), key = b.id + '_' + d;
      if (d < today || d > end || !num(b.amount) || (b.every === 'year' && num(b.month) !== c.getMonth() + 1) || (b.since && d < b.since) || done(key)) continue;
      const p = pockets.find((x) => x.id === b.pocket_id); out.push({ key, name: b.name, amount: num(b.amount), date: d, note: !p ? '' : p.balance >= num(b.amount) ? `The money is ready in your ${p.name} pocket.` : `Your ${p.name} pocket has only ${baht(Math.max(0, p.balance))}.` });
    }
    for (const c of cards) { const d = nextDue(today, c.due); if (!d || d > end || !(c.owed > 0)) continue; const short = c.own ? r2(c.owed - c.own.balance) : 0; out.push({ key: 'card' + c.id + '_' + d, name: c.name, amount: c.owed, date: d, card: true, note: !c.own ? '' : short > 0 ? `Send ${baht(short)} more to ${c.own.name} first.` : `The money is ready in ${c.own.name}.` }); }
    return out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : b.amount - a.amount);
  }
  const letter = (list, today) => ({
    subject: list.length === 1 ? `${list[0].name} is due ${say(list[0].date, today)}` : `${list.length} payments are due soon`,
    body: list.map((e) => `${e.name}: ${baht(e.amount)}, due ${say(e.date, today)}.${e.note ? '\n' + e.note : ''}`).join('\n\n') + '\n\nIf you have already paid, tick it off in the app.',
  });
  return { parts, plan, nextDue, later, hits, soon, letter };
})();
// Reads a bank or card statement, and the text of a payment slip. Everything here happens on the phone or computer: the file is never sent anywhere.
// Banks lay statements out differently, so this looks for the general shape: a date at the start of a line and an amount at the end.
const READ = (() => {
  const pad = (n) => String(n).padStart(2, '0'), r2 = (v) => Math.round((v + Number.EPSILON) * 100) / 100;
  const TH = ['ม.ค', 'ก.พ', 'มี.ค', 'เม.ย', 'พ.ค', 'มิ.ย', 'ก.ค', 'ส.ค', 'ก.ย', 'ต.ค', 'พ.ย', 'ธ.ค'], THL = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'], EN = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
  const monthOf = (s) => { const t = s.toLowerCase().replace(/\s/g, ''); let i = EN.indexOf(t.slice(0, 3)); if (i < 0) i = THL.findIndex((m) => t.startsWith(m)); if (i < 0) i = TH.findIndex((m) => t.replace(/\./g, '').startsWith(m.replace(/\./g, ''))); return i + 1; };
  const MON = '(?:[A-Za-z]{3,9}|[ก-ฮ][ะ-ู]?\\.?\\s?[ก-ฮ][ะ-ู]?\\.|' + THL.join('|') + ')';
  const D1 = new RegExp('^(?:(\\d{4})-(\\d\\d)-(\\d\\d)|(\\d{1,2})\\s?[/.-]\\s?(\\d{1,2})(?:\\s?[/.-]\\s?(\\d{4}|\\d\\d))?(?![\\d,.])|(\\d{1,2})[\\s-]*(' + MON + ')\\.?[\\s-]*(\\d{4}|\\d\\d(?![\\d:,.]|\\s*(?:' + EN.join('|') + ')|\\s?[/-]\\s?\\d))?)', 'i');
  // Thai years are 543 ahead. A date with no year is the latest one that has already passed.
  function date(s, today) {
    const m = String(s).trim().match(D1); if (!m) return null;
    let y = m[1] || m[6] || m[9], mo = +(m[2] || m[5] || 0) || (m[8] ? monthOf(m[8]) : 0), d = +(m[3] || m[4] || m[7]);
    if (!(mo >= 1 && mo <= 12 && d >= 1 && d <= 31)) return null;
    if (y) { y = +y; if (y < 100) y = y >= 60 ? 2500 + y - 543 : 2000 + y; else if (y > 2400) y -= 543; }
    else { y = +today.slice(0, 4); if (`${y}-${pad(mo)}-${pad(d)}` > today) y--; }
    if (d > new Date(y, mo, 0).getDate()) return null;
    return { date: `${y}-${pad(mo)}-${pad(d)}`, len: m[0].length };
  }
  const AMT = /(?<![\d.,])([-+(]?)\s?(?:฿|THB\s?)?(\d{1,3}(?:,\d{3})+|\d+)\.(\d\d)(?![\d])(\))?\s?(CR\b|DR\b|-(?=\s|$))?/gi;
  const PAID = /payment|ชำระ(?:ค่า)?(?:บัตร|เงิน|ยอด)|รับชำระ|autopay|thank you|ขอบคุณ/i, NOT = /^(?:total|sub ?total|balance|previous|opening|closing|brought|carried|ยอดยกมา|ยอดยกไป|ยอดรวม|รวม|b\/f|c\/f|credit limit|minimum)/i, IN = /deposit|received|รับโอน|ฝาก|เงินเดือน|salary|interest|ดอกเบี้ย|เงินโอนเข้า/i;
  const clean = (s) => s.replace(/\s+/g, ' ').replace(/^[\s|:,.-]+|[\s|:,-]+$/g, '').trim().slice(0, 90);

  // ---- a page of text ----
  function lines(text, { card, today }) {
    const rows = [];
    for (const raw of String(text).split(/\r?\n/)) {
      let s = raw.trim(), a = date(s, today); if (!a) continue; s = s.slice(a.len).trim();
      const b = date(s, today); if (b && Math.abs(new Date(b.date) - new Date(a.date)) < 20 * 864e5) s = s.slice(b.len).trim();
      s = s.replace(/^\d\d:\d\d(?::\d\d)?\s*/, ''); const f = [...s.matchAll(AMT)]; if (!f.length) continue;
      const pick = !card && f.length > 1 ? f[f.length - 2] : f[f.length - 1], v = Number(pick[2].replace(/,/g, '') + '.' + pick[3]), last = f[f.length - 1], tail = card ? '' : s.slice(last.index + last[0].length);
      const name = clean(s.slice(0, f[0].index).replace(/\b(?:USD|EUR|JPY|GBP|SGD|HKD|KRW|CNY|AUD)\s*$/, '') + ' ' + tail); if (!v || NOT.test(name)) continue;
      const neg = pick[1] === '-' || pick[1] === '(' || /CR|-/i.test(pick[5] || '');
      rows.push({ date: a.date, name, amount: r2(v), out: card ? !(neg || PAID.test(name)) : null, neg, bal: !card && f.length > 1 ? Number(last[2].replace(/,/g, '') + '.' + last[3]) * (last[1] === '-' ? -1 : 1) : null });
    }
    if (!card) sides(rows); return rows;
  }
  // On an account statement the balance shows which way the money went.
  function sides(rows) {
    let up = 0, down = 0; for (let i = 1; i < rows.length; i++) { const a = rows[i - 1], b = rows[i]; if (a.bal == null || b.bal == null) continue; if (Math.abs(Math.abs(b.bal - a.bal) - b.amount) < .006) up++; if (Math.abs(Math.abs(a.bal - b.bal) - a.amount) < .006) down++; }
    rows.forEach((r, i) => { const o = rows[up >= down ? i - 1 : i + 1], d = o && o.bal != null && r.bal != null ? r2(r.bal - o.bal) : 0; r.out = Math.abs(Math.abs(d) - r.amount) < .006 ? d < 0 : r.neg ? true : !IN.test(r.name); });
  }

  // ---- a table: CSV or Excel ----
  const cellNum = (c) => { const s = String(c ?? '').replace(/[฿,\s]|THB/gi, ''), m = s.match(/^([-+(]?)(\d+(?:\.\d+)?)\)?(CR|DR|-)?$/i); return m ? { v: r2(+m[2]), neg: m[1] === '-' || m[1] === '(' || /CR|-/i.test(m[3] || '') } : null; };
  const cellDate = (c, today) => { if (/^\d{5}(\.\d+)?$/.test(String(c)) && +c > 40000 && +c < 60000) return new Date(Date.UTC(1899, 11, 30) + Math.floor(+c) * 864e5).toISOString().slice(0, 10); return date(c, today)?.date; };
  function table(grid, o) {
    const is = (c, re) => re.test(String(c ?? '').trim()), h = grid.findIndex((r) => r.some((c) => is(c, /date|วันที่/i)) && r.some((c) => is(c, /amount|debit|withdraw|จำนวน|ถอน|เดบิต/i)));
    if (h < 0) return lines(grid.map((r) => r.join('  ')).join('\n'), o);
    const H = grid[h], at = (re, no) => H.findIndex((c) => is(c, re) && !(no && is(c, no))), dt = [at(/transaction date|วันที่ทำรายการ|วันที่ใช้/i), at(/date|วันที่/i)].find((i) => i >= 0), nm = [at(/desc|detail|merchant|รายละเอียด|รายการ|payee|name|ร้าน/i, /date|วันที่/i), at(/channel|ช่องทาง/i)].find((i) => i >= 0), db = at(/debit|withdraw|ถอน|เดบิต|หักบัญชี/i), cr = at(/credit(?! card)|deposit|ฝาก|เครดิต/i), am = [at(/amount.*(?:thb|baht|บาท)|จำนวนเงิน/i), at(/amount|จำนวน/i)].find((i) => i >= 0);
    const rows = []; for (const r of grid.slice(h + 1)) {
      const d = cellDate(r[dt], o.today), a = cellNum(r[db]), b = cellNum(r[cr]), c = cellNum(r[am]), name = clean(String(r[nm] ?? '')); if (!d || NOT.test(name)) continue;
      const x = a?.v ? { v: a.v, out: true } : b?.v ? { v: b.v, out: false } : c?.v ? { v: c.v, neg: c.neg, one: 1 } : null; if (x) rows.push({ date: d, name, amount: x.v, out: x.out, neg: x.neg, one: x.one });
    }
    const one = rows.filter((r) => r.one), flip = one.filter((r) => r.neg).length > one.length / 2;   // some files show spending as minus
    for (const r of one) r.out = o.card ? r.neg === flip && !PAID.test(r.name) : r.neg ? true : flip ? false : !IN.test(r.name);
    return rows;
  }
  function csv(t) {
    t = t.replace(/^\uFEFF/, ''); const head = t.split('\n').slice(0, 8).join('\n'), sep = [',', ';', '\t'].sort((a, b) => head.split(b).length - head.split(a).length)[0], out = [[]]; let c = '', q = false;
    for (let i = 0; i < t.length; i++) { const x = t[i]; if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"') q = true; else if (x === sep) { out.at(-1).push(c); c = ''; } else if (x === '\n') { out.at(-1).push(c.replace(/\r$/, '')); out.push([]); c = ''; } else c += x; }
    out.at(-1).push(c); return out;
  }
  // An Excel file is a zip of small XML files.
  async function xlsx(buf) {
    const v = new DataView(buf), u = new Uint8Array(buf), files = {}; let e = buf.byteLength - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw Error('zip');
    let p = v.getUint32(e + 16, true); for (let n = v.getUint16(e + 10, true); n--;) { const nl = v.getUint16(p + 28, true); files[new TextDecoder().decode(u.subarray(p + 46, p + 46 + nl))] = [v.getUint16(p + 10, true), v.getUint32(p + 20, true), v.getUint32(p + 42, true)]; p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
    const get = async (n) => { const f = files[n]; if (!f) return null; const s = f[2] + 30 + v.getUint16(f[2] + 26, true) + v.getUint16(f[2] + 28, true), d = u.slice(s, s + f[1]); return new DOMParser().parseFromString(f[0] ? await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : new TextDecoder().decode(d), 'text/xml'); };
    const all = (n, t) => [...n.getElementsByTagNameNS('*', t)], txt = (n) => all(n, 't').map((x) => x.textContent).join(''), ss = await get('xl/sharedStrings.xml'), S = ss ? all(ss, 'si').map(txt) : [], grids = [];
    for (const n of Object.keys(files).filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort()) grids.push(...all(await get(n), 'row').map((r) => { const o = []; for (const c of all(r, 'c')) { let i = 0; for (const ch of (c.getAttribute('r') || '').replace(/\d/g, '')) i = i * 26 + ch.charCodeAt(0) - 64; const t = c.getAttribute('t'), x = all(c, 'v')[0]?.textContent ?? ''; o[i ? i - 1 : o.length] = t === 's' ? S[+x] : t === 'inlineStr' ? txt(c) : x; } return Array.from(o, (x) => x ?? ''); }));
    return grids;
  }
  // PDF reading uses Mozilla's pdf.js, loaded only when a PDF is opened. The integrity codes make the browser refuse a changed copy.
  const LIB = './';
  const load = (f, integrity) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = LIB + f; s.integrity = integrity; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = () => no(Error('library')); document.head.append(s); });
  let ready; const pdfjs = () => ready ||= Promise.all([load('pdf.min.js', 'sha512-q+4liFwdPC/bNdhUpZx6aXDx/h77yEQtn4I1slHydcbZK34nLaR3cAeYSJshoxIOq3mjEf7xJE8YWIUHMn+oCQ=='), load('pdf.worker.min.js', 'sha512-BbrZ76UNZq5BhH7LL7pn9A4TKQpQeNCHOo65/akfelcIBbcVvYWOFQKPXIrykE3qZxYjmDX573oa4Ywsc7rpTw==')]).then(() => window.pdfjsLib).catch((e) => { ready = null; throw e; });
  async function pdf(buf, askPassword) {
    const lib = await pdfjs(), job = lib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false, disableFontFace: true }); let stopped = false;
    job.onPassword = async (again, why) => { const p = await askPassword(why === 2); if (p == null) { stopped = true; job.destroy(); } else again(p); };
    let doc; try { doc = await job.promise; } catch (e) { if (stopped) return null; throw e; }
    const out = []; for (let n = 1; n <= doc.numPages; n++) {
      const items = (await (await doc.getPage(n)).getTextContent()).items.filter((i) => i.str.trim()).map((i) => ({ s: i.str, x: i.transform[4], y: i.transform[5], w: i.width, h: Math.abs(i.transform[3]) || 9 })).sort((a, b) => b.y - a.y), rows = [];
      for (const i of items) { const r = rows.at(-1); if (r && Math.abs(r.y - i.y) < i.h * .45) r.l.push(i); else rows.push({ y: i.y, l: [i] }); }
      for (const r of rows) { let end = null, s = ''; for (const i of r.l.sort((a, b) => a.x - b.x)) { s += (end == null ? '' : i.x - end > i.h * .9 ? '  ' : i.x - end > i.h * .12 ? ' ' : '') + i.s; end = i.x + i.w; } out.push(s); }
    }
    doc.destroy(); return out.join('\n');
  }
  // What the statement says about itself: the last digits of the card and the amount to pay.
  function about(text) {
    const d = text.match(/(?:[xX*•]{2,4}[\s-]?)+(\d{4})(?!\d)/), t = text.match(/(?:total amount due|amount due|new balance|statement balance|total balance|ยอดรวมที่ต้องชำระ|ยอดที่ต้องชำระ|ยอดเรียกเก็บ|ยอดชำระเต็มจำนวน)[^\d\n]{0,40}([\d,]+\.\d\d)/i);
    return { digits: d ? d[1] : '', total: t ? Number(t[1].replace(/,/g, '')) : null };
  }
  async function file(f, o, askPassword) {
    const buf = await f.arrayBuffer(), b = new Uint8Array(buf.slice(0, 4)), sig = String.fromCharCode(...b);
    if (sig === '%PDF') { const t = await pdf(buf, askPassword); return t == null ? null : { rows: lines(t, o), empty: !t.trim(), ...about(t) }; }
    if (sig.startsWith('PK')) { const g = await xlsx(buf); return { rows: table(g, o), ...about(g.map((r) => r.join('  ')).join('\n')) }; }
    let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch { t = new TextDecoder('windows-874').decode(buf); }
    return paste(t, o);
  }
  const paste = (t, o) => ({ rows: /[,;\t]/.test(t.split('\n')[0]) || /\t/.test(t) ? table(csv(t), o) : lines(t, o), ...about(t) });

  // ---- a payment slip, from the words Google read in the picture ----
  function slip(text, today) {
    const L = text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean), nums = (s) => { const m = s.match(/(\d{1,3}(?:,\d{3})+|\d+)\.(\d\d)(?!\d)/); return m ? Number(m[1].replace(/,/g, '') + '.' + m[2]) : 0; }; let amount = 0;
    for (let i = 0; i < L.length && !amount; i++) if (/จำนวน|amount/i.test(L[i])) amount = nums(L[i]) || nums(L[i + 1] || '');
    if (!amount) amount = Math.max(0, ...L.filter((s) => !/ค่าธรรมเนียม|fee|คงเหลือ|balance/i.test(s)).map(nums));
    let when = null, time = ''; for (const s of L) for (const m of s.matchAll(/\d{1,2}/g)) { const x = date(s.slice(m.index), today); if (!when && x && x.len > 5 && x.date <= today && x.date > '2015') { when = x.date; time = (s.slice(m.index + x.len).match(/\b([01]?\d|2[0-3]):([0-5]\d)/) || [''])[0]; } } if (!time) time = (text.match(/\b([01]\d|2[0-3]):[0-5]\d/) || [''])[0];
    const person = /^(?:นาย|นาง|นางสาว|น\.\s?ส\.|ด\.\s?[ชญ]\.|mr\.?\s|mrs\.?\s|ms\.?\s|miss\s|บจก|บริษัท|บมจ|หจก|ร้าน)/i, who = L.filter((s) => person.test(s)), i = L.findIndex((s) => /^(?:ไปยัง|ไปที่|ผู้รับ|to\b)/i.test(s)), after = i < 0 ? '' : L[i].replace(/^(?:ไปยัง|ไปที่|ผู้รับ(?:เงิน)?|to)\s*:?\s*/i, '') || L[i + 1] || '';
    const masks = [...text.matchAll(/(?<![\w])[xX*•\d](?:[xX*•\d]|-(?=[xX*•\d])){6,}/g)].map((m) => m[0]).filter((m) => /[xX*•]/.test(m)).map((m) => m.replace(/\D/g, '').slice(-5)).filter((x) => x.length >= 3), ref = (text.match(/(?:เลขที่รายการ|รหัสอ้างอิง|เลขที่อ้างอิง|transaction (?:id|no\.?|number)|ref(?:erence)?(?: ?(?:id|no\.?|code))?)\s*:?\s*([A-Za-z0-9]{8,})/i) || [])[1] || '';
    return amount ? { amount, date: when || today, time: /^\d:/.test(time) ? '0' + time : time, name: clean(after || who[1] || ''), from: masks[0] || '', to: masks[1] || '', ref } : null;
  }
  return { file, paste, slip, lines, table, csv, date };
})();
const RULES = (() => { let ids = [], made = []; const newId = () => { const i = ids.shift() || crypto.randomUUID(); made.push(i); return i; };
// Turns one bank message into a record. Pure text in, plain object out, so it can be tested without a server.

const CODES = /รหัสยืนยัน|รหัสผ่านครั้งเดียว|\bOTP\b|one[- ]time pass|verification code|verify your/i;
const num = (s) => (s == null ? undefined : Number(s.replace(/,/g, "")));
const digitsOf = (s = "") => s.replace(/\D/g, "");

// A bank name in an email, as the short name used in the app. With "known", anything else gives "".
function bankName(s = "", known = false) {
  const t = s.toLowerCase();
  const list = [
    [/kasikorn|กสิกร|kbank/, "KBank"], [/tmbthanachart|ttb|ทหารไทย|ธนชาต|ทีทีบี/, "ttb"], [/united overseas|uob|ยูโอบี/, "UOB"],
    [/siam commercial|scb|ไทยพาณิชย์/, "SCB"], [/bangkok bank|bbl|กรุงเทพ/, "Bangkok Bank"], [/ayudhya|krungsri|กรุงศรี/, "Krungsri"],
    [/krung ?thai|ktb|กรุงไทย/, "Krungthai"], [/government savings|gsb|ออมสิน/, "GSB"], [/kiatnakin|kkp|เกียรตินาคิน/, "KKP"],
    [/cimb/, "CIMB"], [/land and houses|lh bank|แลนด์/, "LH Bank"], [/tisco|ทิสโก้/, "TISCO"],
  ];
  return list.find(([re]) => re.test(t))?.[1] ?? (known ? "" : s.trim().slice(0, 40));
}

// People have a title in front of their name. They are never sorted as shops.
const isPerson = (n) => /^(นาย|นาง|นางสาว|น\.\s*ส\.|ด\.ช\.|ด\.ญ\.|mr\.?\s|mrs\.?\s|ms\.?\s|miss\s)/i.test(n.trim());

// Whole words only. Short Thai fragments are left out on purpose: they also appear inside people's names.
const RULES = [
  [["starbucks", "cafe amazon", "คาเฟ่อเมซอน", "กาแฟ", "coffee", "คาเฟ่", "cafe", "café", "roasters"], "Food", "Coffee"],
  [["grabfood", "line man", "lineman", "foodpanda", "robinhood"], "Food", "Delivery"],
  [["lotus", "lotuss", "big c", "makro", "tops", "gourmet market", "villa market", "โลตัส", "บิ๊กซี", "แม็คโคร"], "Food", "Groceries"],
  [["restaurant", "ร้านอาหาร", "ก๋วยเตี๋ยว", "ราเมง", "ramen", "sushi", "mcdonald", "kfc", "mk restaurant", "ข้าวมันไก่", "ข้าวแกง", "ส้มตำ"], "Food", "Meals out"],
  [["bakery", "เบเกอรี่", "ไอศกรีม"], "Food", "Snacks and desserts"],
  [["7-eleven", "7 eleven", "cp all", "familymart", "food"], "Food"],
  [["การไฟฟ้านครหลวง", "การไฟฟ้าส่วนภูมิภาค", "mea", "pea"], "Bills", "Electricity"],
  [["การประปานครหลวง", "การประปาส่วนภูมิภาค", "mwa", "pwa"], "Bills", "Water"],
  [["ais", "true move", "truemove", "dtac"], "Bills", "Phone"],
  [["3bb", "ais fibre", "true online", "nt broadband"], "Bills", "Home internet"],
  [["bts", "mrt", "rabbit card", "bem"], "Transportation", "BTS and MRT"],
  [["grab", "bolt", "taxi", "แท็กซี่"], "Transportation", "Taxi and ride apps"],
  [["ptt station", "ptt", "bangchak", "shell", "esso", "caltex", "ปั๊มน้ำมัน"], "Transportation", "Fuel"],
  [["easy pass", "m-pass", "expressway", "ทางด่วน"], "Transportation", "Tolls"],
  [["parking", "ที่จอดรถ"], "Transportation", "Parking"],
  [["major cineplex", "sf cinema", "cineplex"], "Entertainment", "Movies"],
  [["steam", "playstation", "nintendo"], "Entertainment", "Games"],
  [["โรงพยาบาล", "hospital", "คลินิก", "clinic"], "Health", "Doctor and hospital"],
  [["pharmacy", "ร้านขายยา", "ร้านยา", "fascino", "boots", "watsons"], "Health", "Medicine"],
  [["ทันตกรรม", "dental"], "Health", "Dental"],
  [["fitness", "gym"], "Health", "Gym and sports"],
  [["homepro", "โฮมโปร", "ikea", "thai watsadu", "ไทวัสดุ"], "Home"],
  [["shopee", "lazada", "tiktok shop"], "Shopping", "Online orders"],
  [["uniqlo", "zara", "h&m"], "Shopping", "Clothes"],
  [["banana it", "jib", "it city", "power buy", "studio7", "studio 7"], "Shopping", "Gadgets"],
  [["central", "robinson", "the mall"], "Shopping"],
  [["claude", "anthropic", "openai", "chatgpt", "perplexity"], "Subscriptions", "AI tools"],
  [["netflix", "spotify", "youtube premium", "disney+"], "Subscriptions", "Music and video"],
  [["icloud", "google one", "dropbox"], "Subscriptions", "Cloud storage"],
  [["ประกันชีวิต", "life insurance", "เอไอเอ", "aia"], "Insurance", "Life"],
  [["ประกันภัย", "insurance"], "Insurance"],
];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const letter = "\\p{L}\\p{M}\\p{N}";
const TESTS = RULES.map(([words, main, sub]) => ({
  main, sub,
  // Thai has no spaces between words, so long Thai words may sit inside a shop name. Latin words must stand alone.
  re: new RegExp(words.map((w) => /[฀-๿]/.test(w) ? esc(w) : `(?<![${letter}])${esc(w)}(?![${letter}])`).join("|"), "iu"),
}));
function guess(name) {
  if (!name || isPerson(name)) return {};
  const t = TESTS.find((r) => r.re.test(name));
  return t ? { main: t.main, ...(t.sub ? { sub: t.sub } : {}) } : {};
}

const SHOP = /\s*\((?:ชื่อบัญชี|Account Name):.*\)\s*$/;

function kbank(m) {
  const subject = m.subject ?? "", all = m.body ?? "";
  if (!/^Result of /i.test(subject)) return { skip: true };                 // news, terms, notices
  if (!/\(Success\)/i.test(subject)) return { skip: true };                 // nothing left the account
  const at = all.lastIndexOf("Transaction Date:");
  const b = at < 0 ? "" : all.slice(at);                                    // the English half of the email
  const get = (label) => b.match(new RegExp(`(?:^|\\n)[ \\t]*${label}[ \\t]*:[ \\t]*([^\\r\\n]+)`))?.[1].trim();
  const d = get("Transaction Date")?.match(/^(\d\d)\/(\d\d)\/(\d{4})\s+(\d\d:\d\d)(:\d\d)?/);
  const ref = get("Transaction Number"), amount = num(get("Amount \\(THB\\)")), from = digitsOf(get("(?:Paid )?From Account"));
  if (!d || !ref || !amount || !(amount > 0) || !from) return null;
  const base = {
    ref: "KBank:" + ref, at: `${d[3]}-${d[2]}-${d[1]}T${d[4]}${d[5] ?? ":00"}+07:00`, amount, fee: num(get("Fee \\(THB\\)")) ?? 0,
    balance: num(get("Available Balance \\(THB\\)")), bank: "KBank", digits: from,
  };
  if (get("To Wallet ID") || /Top-up/i.test(subject)) {
    const w = digitsOf(get("To Wallet ID")).slice(-4), name = get("Wallet Name") ?? "Wallet";
    return { ...base, type: "top_up", payee: name.slice(0, 90), to_bank: name.slice(0, 40), to_digits: w, to_match: w ? [w] : [] };
  }
  if (get("To Bank")) {
    const n = digitsOf(get("To Account"));
    // KBank shows digits 6 to 9 of its own account numbers, so both forms are kept for matching.
    return { ...base, type: "transfer", payee: (get("Account Name") ?? "").slice(0, 90), to_bank: bankName(get("To Bank")), to_digits: n.slice(-4), to_match: [n.slice(-4), n.slice(-5, -1)].filter((x) => x.length === 4) };
  }
  if (get("To PromptPay ID")) {
    return { ...base, type: "promptpay", payee: (get("Received Name") ?? "").slice(0, 90), to_digits: digitsOf(get("To PromptPay ID")).slice(-4) };
  }
  const shop = get("Company Name");
  if (!shop) return null;
  const payee = shop.replace(SHOP, "").trim().slice(0, 90);
  return { ...base, type: "bill", payee, ...(isPerson(shop.match(/\((?:ชื่อบัญชี|Account Name):\s*([^)]*)/)?.[1] ?? "") && !guess(payee).main ? {} : guess(payee)) };
}

// ---------- alerts sent by the iPhone ----------
// The text of one phone notification: its title on the first line, then the message. Wording differs between banks and changes
// over time, so only a plain card purchase is recorded. Anything else with an amount waits for review, and chats are dropped.
const SECRET = /OTP|รหัส(?:ยืนยัน|ลับ|ผ่าน|\s*\d)|passcode|password|verification|ห้ามบอก|ห้ามแจ้ง|do not share|\bPIN\s*[:=]?\s*\d/i;
const BAHT = /(?:(?:฿|THB|บาท)\s*(\d[\d,]*(?:\.\d{1,2})?)|(\d[\d,]*(?:\.\d{1,2})?)\s*(?:บาท|บ\.|THB|baht|฿))/gi;
const NOT_SPENT = /(?:คงเหลือ|วงเงิน|ใช้ได้|ค่าธรรมเนียม|available|balance|remaining|limit|fee)[^\d฿]{0,20}$/i;
const SPENT = /ใช้จ่าย|รูดบัตร|ซื้อสินค้า|ชำระค่าสินค้า|ยอดใช้บัตร|ใช้บัตร|\b(?:spent|purchase|charged)\b|card (?:payment|transaction|used)|paid (?:at|to)\b/i;
const FAILED = /ไม่สำเร็จ|ไม่อนุมัติ|ถูกปฏิเสธ|declined|failed|unsuccessful|rejected/i;
const UNCLEAR = /คืนเงิน|ยกเลิก|ได้รับชำระ|รับชำระ|ชำระบัตร|ชำระยอด|เงินเข้า|รับโอน|โอนเงิน|ถอน|แบ่งจ่าย|refund|revers|cancel|received|deposit|withdraw|transfer/i;
const ADVERT = /สินเชื่อ|กู้|ดอกเบี้ย|โปรโมชั่น|โปรโมชัน|ส่วนลด|สมัคร|สูงสุด|ขั้นต่ำ|เมื่อใช้จ่าย|เมื่อมียอด|ทุกๆ|ทุก ๆ|ครบทุก|ลุ้น|รับฟรี|\bloan|promo|discount|\boffer|apply now|up to|minimum|when you spend|every\b/i;
const BILL_DUE = /ครบกำหนด|ยอดเรียกเก็บ|ใบแจ้งยอด|statement|payment due|due date/i;
function shopIn(text) {
  for (const m of text.matchAll(/(?:(?<!วัน|เ|พื้น|หน้า|สถาน)ที่(?:ร้าน(?:ค้า)?)?|ร้านค้า|\bmerchant|\bat\b|@)[ \t]*:?[ \t]*([^\n]+)/gi)) {
    const s = m[1].split(/\s*(?:วันที่|เมื่อ|เวลา|คงเหลือ|วงเงิน|ยอด|จำนวน|สอบถาม|โทร|ด้วยบัตร|ผ่านบัตร|บัตร|\bon\s+\d|\bavailable\b|\bbalance\b|\bcall\b|\busing\b|\bwith card\b|\(|(?:THB|฿)\s*\d|\d[\d,.]*\s*(?:บาท|THB)|\d{1,2}[/.-]\d{1,2}[/.-]|\d{1,2}:\d\d)/i)[0].replace(/[\s.,;:-]+$/, "").trim();
    if (/\p{L}/u.test(s) && !/^(?:ลงท้าย|ผ่านมา|ท่าน|คุณ)/.test(s)) return s.slice(0, 90);
  }
  return "";
}
function phoneAlert(m) {
  const text = m.body ?? "", title = text.trim().split("\n")[0];
  const bank = bankName(m.app, true) || bankName(title, true);               // LINE: only a chat named after a bank counts
  if (!bank || SECRET.test(text) || CODES.test(text) || FAILED.test(text)) return { skip: true };
  const found = [...text.matchAll(BAHT)], sums = [...new Set(found.filter((x) => !NOT_SPENT.test(text.slice(0, x.index))).map((x) => num(x[1] ?? x[2])).filter((v) => v > 0))];
  const card = text.match(/(?:(?<![a-wyz])[x*•]+[- ]?|ลงท้าย(?:ด้วย)?\s*|เลขท้าย\s*|บัตร[^\d\n]{0,20}|ending(?: in| with)?\s*)(\d{4})(?!\d|[,.]\d|\s*(?:บาท|บ\.|THB|฿))/i)?.[1] ?? "";
  if (!found.length || BILL_DUE.test(text) || (ADVERT.test(text) && !card)) return { skip: true };
  if (sums.length !== 1 || !SPENT.test(text) || UNCLEAR.test(text) || ADVERT.test(text)) return null;
  const payee = shopIn(text);
  return { type: "card_purchase", at: m.received, amount: sums[0], bank, digits: card, payee, ...guess(payee) };
}

// null means "a person should look at this". A guess is never saved as if it were certain.
function parse(m) {
  const sender = (m.sender ?? "").toLowerCase();
  if (m.source === "phone:screen") return SECRET.test(m.body ?? "") || CODES.test(m.body ?? "") || !/\d\.\d\d(?!\d)/.test(m.body ?? "") ? { skip: true } : null;   // a picture of the screen always waits for you
  if (/^phone:/.test(m.source ?? "")) return phoneAlert(m);
  if (CODES.test(`${m.subject ?? ""}\n${m.body ?? ""}`)) return { skip: true };
  if (/kplus@kasikornbank\.com/.test(sender)) return kbank(m);
  if (/@(ttbbank|tmbbank)\.com/.test(sender)) {
    // The first real card email has not arrived yet, so anything that looks like a transaction goes to the review list.
    return /(บาท|THB|฿)/i.test(m.body ?? "") && /(ใช้จ่าย|รายการ|บัตรเครดิต|transaction|spending|purchase|credit card)/i.test(`${m.subject} ${m.body}`) ? null : { skip: true };
  }
  return null;
}
// The rules of the app: what a record may look like, how emails are sorted, balances, gaps, answers, backup.
// Works on plain lists in memory. google.js reads them from the Sheet and writes the changes back.
// Column types: t text, n number, j list or object, b yes/no, d date and time (Bangkok).
const TABLES = {
  accounts: { id: 't', name: 't', kind: 't', bank: 't', match_digits: 'j', use_for: 't', anchor_balance: 'n', anchor_at: 'd', details: 'j', archived: 'b', created_at: 'd' },
  categories: { id: 't', parent_id: 't', type: 't', name: 't', sort: 'n' },
  transactions: { id: 't', occurred_at: 'd', kind: 't', amount: 'n', fee: 'n', account_id: 't', to_account_id: 't', payee: 't', payee_bank: 't', payee_digits: 't', category_id: 't', source: 't', ref: 't', balance_after: 'n', review: 'j', refund_of: 't', note: 't', created_at: 'd' },
  alerts: { id: 't', source: 't', external_id: 't', received_at: 'd', subject: 't', body: 't', status: 't' },
  rules: { id: 't', match_key: 't', category_id: 't', to_account_id: 't' },
  pockets: { id: 't', account_id: 't', name: 't', split: 'n', target: 'n', due: 't' },
  pocket_moves: { id: 't', pocket_id: 't', transaction_id: 't', amount: 'n', at: 'd', note: 't' },
  items: { id: 't', data: 'j' },
  profile: { id: 't', own_names: 'j' },
};
const NONE = ['parent_id', 'account_id', 'to_account_id', 'category_id', 'ref', 'balance_after', 'refund_of', 'body', 'due', 'transaction_id'];   // empty means "none", not ""
const DEFAULTS = {
  accounts: () => ({ bank: '', match_digits: [], use_for: 'spend', anchor_balance: 0, anchor_at: stamp(), details: {}, archived: false, created_at: stamp() }),
  categories: () => ({ parent_id: null, sort: 100 }),
  transactions: () => ({ fee: 0, account_id: null, to_account_id: null, payee: '', payee_bank: '', payee_digits: '', category_id: null, source: 'typed', ref: null, balance_after: null, review: [], refund_of: null, note: '', created_at: stamp() }),
  alerts: () => ({ received_at: stamp(), subject: '', body: null }),
  rules: () => ({ category_id: null, to_account_id: null }),
  pockets: () => ({ split: 0, target: 0, due: null }),
  pocket_moves: () => ({ transaction_id: null, at: stamp(), note: '' }),
  items: () => ({}), profile: () => ({ own_names: [] }),
};

class Refused extends Error {}                                               // a message meant for the person
const refuse = (m) => { throw new Refused(m); };
const cents = (v) => Math.round((Number(v) + Number.EPSILON) * 100) / 100;
const when = (s) => new Date(s).getTime();
const stamp = (v) => { const t = v == null ? Date.now() : when(v); if (isNaN(t)) refuse('That date cannot be read.'); return new Date(t + 7 * 36e5).toISOString().slice(0, 23) + '+07:00'; };
const byId = (db, t, id) => id == null ? null : db[t].find((r) => r.id === id) || null;
const nameKey = (p) => (p || '').toLowerCase().trim().replace(/^(นางสาว|น\.\s*ส\.|นาย|นาง|mr\.?|mrs\.?|ms\.?|miss)\s+/, '').replace(/\s+/g, ' ').trim();
// You type the last 5 digits. Emails show 4 of them: KBank hides the final one, other banks show the final 4.
const sameNo = (d, x) => d === x || (d.length === 5 && String(x || '').length === 4 && (d.startsWith(x) || d.endsWith(x)));
const ruleKey = (p, digits) => nameKey(p) + (digits ? '#' + digits : '');     // PromptPay hides the bank, so digits keep two people with one name apart
const without = (list, ...x) => list.filter((r) => !x.includes(r));

// ---------- one record at a time ----------
function check(db, t, r) {
  const oneOf = (k, list) => { if (!list.includes(r[k])) refuse(`"${k}" is not right.`); };
  const real = (k, table) => { if (r[k] != null && !byId(db, table, r[k])) refuse('That record points to something that is not here any more.'); };
  const money = (k, min) => { if (typeof r[k] !== 'number' || !isFinite(r[k]) || r[k] < min || Math.abs(r[k]) > 1e11) refuse('The amount is not right.'); r[k] = cents(r[k]); };
  if ('name' in TABLES[t]) { r.name = String(r.name || '').trim(); if (!r.name) refuse('Give it a name.'); }
  if (t === 'accounts') {
    oneOf('kind', ['bank', 'wallet', 'cash', 'pocket', 'card', 'investment', 'asset', 'debt']); oneOf('use_for', ['spend', 'save', 'invest']); money('anchor_balance', -1e11);
    r.match_digits = r.match_digits.map((d) => String(d).replace(/\D/g, '').slice(-5)).filter(Boolean);
  } else if (t === 'categories') {
    oneOf('type', ['spending', 'income']); real('parent_id', 'categories');
    if (r.parent_id && (r.parent_id === r.id || byId(db, t, r.parent_id).parent_id)) refuse('A subcategory goes under a main category.');
    if (db[t].some((c) => c !== r && c.id !== r.id && c.type === r.type && c.parent_id === r.parent_id && c.name.toLowerCase() === r.name.toLowerCase())) refuse('That name is already used.');
  } else if (t === 'transactions') {
    oneOf('kind', ['out', 'in', 'transfer']); money('amount', 0.01); money('fee', 0); if (r.balance_after != null) money('balance_after', -1e11);
    real('account_id', 'accounts'); real('to_account_id', 'accounts'); real('category_id', 'categories'); real('refund_of', t);
    if (r.kind === 'transfer' ? r.category_id != null : r.to_account_id != null) refuse('Only a move between your accounts has a second account.');
    if (r.account_id && r.account_id === r.to_account_id) refuse('Choose two different accounts.');
    if (r.ref && db[t].some((x) => x.id !== r.id && x.ref === r.ref)) refuse('That payment is already recorded.');
  } else if (t === 'alerts') oneOf('status', ['read', 'duplicate', 'skipped', 'review', 'closed']);
  else if (t === 'rules') { real('category_id', 'categories'); real('to_account_id', 'accounts'); if ((r.category_id == null) === (r.to_account_id == null)) refuse('Choose a category or an account.'); }
  else if (t === 'pockets') { real('account_id', 'accounts'); if (!r.account_id) refuse('Choose the account that holds the money.'); money('split', 0); money('target', 0); }
  else if (t === 'pocket_moves') { real('pocket_id', 'pockets'); real('transaction_id', 'transactions'); money('amount', -1e11); if (!r.pocket_id || !r.amount) refuse('Choose a pocket and an amount.'); }
  return r;
}
function tidy(t, v) {                                                        // keep only known columns, in one form
  const out = {};
  for (const k in TABLES[t]) {
    if (!(k in v) || v[k] === undefined) continue; const x = v[k], ty = TABLES[t][k];
    out[k] = x === null || (x === '' && NONE.includes(k)) ? null : ty === 'n' ? Number(x) : ty === 'd' ? stamp(x) : ty === 'b' ? !!x : ty === 't' ? String(x).slice(0, 5000) : x;
  }
  return out;
}
function insert(db, t, v) { const r = Object.assign({ id: newId() }, DEFAULTS[t](), tidy(t, v)); if (byId(db, t, r.id)) refuse('That record is already here.'); check(db, t, r); db[t].push(r); return r; }
function update(db, t, id, v) { const r = byId(db, t, id); if (!r) refuse('That record is not here any more.'); const next = Object.assign({}, r, tidy(t, v), { id }); check(db, t, next); return Object.assign(r, next); }
function remove(db, t, id) {
  const used = (tables) => tables.some(([x, k]) => db[x].some((r) => r[k] === id));
  if (t === 'accounts' && used([['transactions', 'account_id'], ['transactions', 'to_account_id'], ['pockets', 'account_id'], ['rules', 'to_account_id']])) refuse('It is still used by some records, so it was kept.');
  if (t === 'categories') { if (used([['transactions', 'category_id'], ['categories', 'parent_id']])) refuse('It is still used by some records, so it was kept.'); db.rules = db.rules.filter((r) => r.category_id !== id); }
  if (t === 'transactions') { db.items = db.items.filter((i) => !(i.data && ['share', 'plan', 'div'].includes(i.data.kind) && i.data.tx === id)); db.pocket_moves = db.pocket_moves.filter((m) => m.transaction_id !== id); for (const r of db.transactions) if (r.refund_of === id) r.refund_of = null; }
  if (t === 'pockets') { db.pocket_moves = db.pocket_moves.filter((m) => m.pocket_id !== id); for (const i of db.items) if (i.data && i.data.pocket_id === id) i.data = Object.assign({}, i.data, { pocket_id: '' }); }
  db[t] = db[t].filter((r) => r.id !== id);
}

// ---------- balances ----------
const NO_BALANCE = -1e12;
function entries(db) {
  const by = {}; const put = (a, t, delta, bal) => (by[a] = by[a] || []).push({ tx: t.id, at: when(t.occurred_at), delta, bal });
  for (const t of db.transactions) {
    if (t.account_id) put(t.account_id, t, t.kind === 'in' ? t.amount - t.fee : -(t.amount + t.fee), t.balance_after);
    if (t.to_account_id) put(t.to_account_id, t, t.amount, null);
  }
  // Two payments in the same second: the one that left the higher balance came first.
  const key = (e) => e.bal == null ? NO_BALANCE : e.bal;
  for (const a in by) by[a].sort((x, y) => x.at - y.at || key(y) - key(x) || (x.tx < y.tx ? -1 : 1));
  return by;
}
// The newest balance a bank reported (or the owner typed), plus everything recorded after it.
function balances(db, by) {
  return db.accounts.map((a) => {
    const list = by[a.id] || [], from = when(a.anchor_at); let i = -1;
    list.forEach((e, n) => { if (e.bal != null && e.at > from) i = n; });
    const later = i >= 0 ? list.slice(i + 1) : list.filter((e) => e.at > from);
    return { account_id: a.id, balance: cents(later.reduce((s, e) => s + e.delta, i >= 0 ? list[i].bal : a.anchor_balance)), confirmed_at: i >= 0 ? stamp(list[i].at) : a.anchor_at };
  });
}
// Each bank email shows the balance after the payment. A difference means something was missed.
function gapsOf(by) {
  const out = [];
  for (const a in by) {
    let sum = 0, last = null;
    for (const e of by[a]) {
      sum += e.delta; if (e.bal == null) continue;
      const base = e.bal - sum, gap = last && cents(base - last.base);
      if (gap) out.push({ account_id: a, tx_id: e.tx, since: stamp(last.at), until: stamp(e.at), gap });
      last = { base, at: e.at };
    }
  }
  return out.sort((x, y) => when(x.until) - when(y.until));
}
// ---------- one bank email ----------
function record(db, m) {
  if (db.alerts.some((a) => a.source === m.source && a.external_id === m.id)) return 'repeat';
  const x = parse(m), alert = insert(db, 'alerts', { source: m.source, external_id: m.id, received_at: m.received, subject: String(m.subject || '').slice(0, 300), status: 'read' });
  if (!x) { alert.status = 'review'; alert.body = hideNumbers(m.body).slice(0, 4000); return 'review'; }
  if (x.skip) { alert.status = 'skipped'; alert.subject = ''; return 'skipped'; }
  const T = db.transactions, at = when(x.at), near = (t, ms) => Math.abs(when(t.occurred_at) - at) < ms, amount = cents(x.amount), payee = x.payee || '', digits = (x.to_digits || '').slice(-4);
  if (x.ref && T.some((t) => t.ref === x.ref)) { alert.status = 'duplicate'; return 'duplicate'; }

  const live = db.accounts.filter((a) => !a.archived), review = [];
  const cards = x.type === 'card_purchase' ? live.filter((a) => a.kind === 'card' && a.bank.toLowerCase() === x.bank.toLowerCase()) : [];
  const from = (live.find((a) => a.bank === x.bank && a.match_digits.some((d) => sameNo(d, x.digits))) || (!x.digits && cards.length === 1 ? cards[0] : {})).id || null;   // no digits in the alert: fine if you have one card there
  if (!from) review.push('account');
  let kind = ['money_in', 'refund'].includes(x.type) ? 'in' : 'out', to = null, rule = null, cat = null;
  const own = ((db.profile[0] || {}).own_names || []).some((o) => nameKey(o) === nameKey(payee));
  const known = (ok) => [ruleKey(payee, digits), ruleKey(payee, '')].map((k) => db.rules.find((r) => r.match_key === k && ok(r))).find(Boolean) || null;

  // own transfers: account number, then the remembered answer, then the owner's name
  if (kind === 'out' && x.type !== 'card_purchase') {
    to = (live.find((a) => a.id !== from && x.to_bank && a.bank === x.to_bank && a.match_digits.some((d) => (x.to_match || []).some((m) => sameNo(d, m)))) || {}).id || null;
    if (!to) { rule = known(() => true); to = rule && rule.to_account_id !== from ? rule.to_account_id : null; }
    if (to) kind = 'transfer';
    else if (!(rule && rule.category_id) && (x.type === 'top_up' || own)) { kind = 'transfer'; review.push(x.type === 'top_up' ? 'wallet' : 'own_account'); }
  }

  // the same money seen from the other side
  if (['transfer', 'promptpay', 'money_in'].includes(x.type) && from) {
    if (kind === 'in') {
      const same = T.filter((t) => t.kind === 'transfer' && t.amount === amount && t.account_id !== from && (t.to_account_id === from || !t.to_account_id) && near(t, 864e5));
      if (same.length === 1) { const t = same[0]; t.to_account_id = from; t.review = without(t.review, 'own_account', 'wallet'); alert.status = 'duplicate'; return 'matched'; }
    } else if (!to) {
      const same = T.filter((t) => t.kind === 'in' && t.amount === amount && t.account_id && t.account_id !== from && !t.refund_of && near(t, 36e5));
      if (same.length === 1) { const t = same[0]; update(db, 'transactions', t.id, { kind: 'transfer', to_account_id: t.account_id, account_id: from, category_id: null, ref: x.ref || t.ref, fee: x.fee || 0, occurred_at: x.at, payee, balance_after: x.balance, review: [] }); return 'matched'; }
    }
  }
  if (kind !== 'transfer') {
    rule = rule || known((r) => r.category_id); cat = rule && rule.category_id;
    if (!cat && x.main) {
      const main = db.categories.find((c) => !c.parent_id && c.name === x.main && c.type === (kind === 'in' ? 'income' : 'spending')), sub = main && db.categories.find((c) => c.parent_id === main.id && c.name === x.sub);
      cat = (sub || main || {}).id || null;
    }
    if (!cat) review.push('category');
  }

  // the same payment typed by hand, or reported by another source
  const twin = T.filter((t) => (!t.ref || !x.ref) && t.kind === kind && t.amount === amount && (!t.account_id || t.account_id === from || (!from && x.type === 'card_purchase' && !x.digits && byId(db, 'accounts', t.account_id).bank === x.bank)) && !t.source.split('+').includes(m.source) && near(t, t.source === 'typed' ? 864e5 : 9e5));
  if (twin.length === 1) {
    const t = twin[0], had = t.category_id;
    if (!x.ref && t.source !== 'typed') {                                    // a second alert adds only what is missing
      const review = from ? without(t.review, 'account') : t.review;
      update(db, 'transactions', t.id, { source: t.source + '+' + m.source, account_id: t.account_id || from, payee: t.payee || payee, category_id: had || cat, review: had || cat ? without(review, 'category') : review }); alert.status = 'duplicate'; return 'matched';
    }
    update(db, 'transactions', t.id, { source: x.ref ? t.source : t.source + '+' + m.source, ref: x.ref, occurred_at: x.at, fee: x.fee || 0, balance_after: x.balance, account_id: t.account_id || from, to_account_id: t.to_account_id || to, payee: t.payee || payee, category_id: had || cat, review: had ? without(review, 'category') : t.to_account_id ? without(review, 'wallet', 'own_account') : review });
    alert.status = 'duplicate'; return 'matched';
  }
  if (twin.length > 1 || (!x.ref && T.some((t) => !t.ref && t.kind === kind && t.amount === amount && t.account_id === from && t.source.split('+').includes(m.source) && near(t, 3e5)))) review.push('looks_alike');
  const t = insert(db, 'transactions', { occurred_at: x.at, kind, amount, fee: x.fee || 0, account_id: from, to_account_id: to, payee, payee_bank: x.to_bank || '', payee_digits: digits, category_id: cat, source: m.source, ref: x.ref, balance_after: x.balance, review });
  return t.review.length ? 'review' : 'saved';
}
const hideNumbers = (s) => String(s || '').replace(/(?<![\w.,])\d[\d -]{8,}\d(?![\w.,])/g, (n) => '…' + n.replace(/\D/g, '').slice(-4));

// ---------- answers from the review list ----------
// Remembering applies the answer to the same payee, past and future.
function answer(db, a) {
  const t = byId(db, 'transactions', a.p_tx), cat = a.p_category || null, to = a.p_to_account || null;
  if (!t) refuse('That record is not here.'); if (!cat === !to) refuse('Choose a category or an account.'); if (t.kind === 'in' && to) refuse('Money coming in needs a category.');
  let list = [t];
  if (a.p_remember !== false && t.payee) {
    const key = ruleKey(t.payee, t.payee_digits), rule = db.rules.find((r) => r.match_key === key);
    if (rule) update(db, 'rules', rule.id, { category_id: cat, to_account_id: to }); else insert(db, 'rules', { match_key: key, category_id: cat, to_account_id: to });
    list = list.concat(db.transactions.filter((o) => o !== t && (o.kind === 'in') === (t.kind === 'in') && ruleKey(o.payee, o.payee_digits) === key && o.review.some((r) => ['category', 'own_account', 'wallet'].includes(r))));
  }
  for (const o of list) {
    const review = without(o.review, 'category', 'own_account', 'wallet');
    if (cat) {
      update(db, 'transactions', o.id, { kind: o.kind === 'in' ? 'in' : 'out', to_account_id: null, category_id: cat, review });
    } else if (o.account_id !== to) { update(db, 'transactions', o.id, { kind: 'transfer', category_id: null, to_account_id: to, review }); }
    else if (o === t) refuse('Choose a different account.');
  }
  return list.length;
}

// ---------- card and bank statements ----------
// Each line is compared with what is already recorded, so a payment is never counted twice. Nothing is saved until the owner says so.
const dayOf = (s) => stamp(s).slice(0, 10), apart = (a, b) => Math.round(Math.abs(new Date(a) - new Date(b)) / 864e5);
const PAYWORD = /payment|ชำระ(?:ค่า)?(?:บัตร|เงิน|ยอด)|รับชำระ|autopay|thank you|ขอบคุณ/i;
function readStatement(db, a) {
  const acc = byId(db, 'accounts', a.account_id); if (!acc) refuse('Choose the card or account first.');
  const seen = {}, rows = (a.rows || []).slice(0, 2000).filter((r) => r.amount > 0 && /^\d{4}-\d\d-\d\d$/.test(r.date)).map((r) => { const base = ['St', acc.id.slice(0, 8), r.date, r.out ? 'o' : 'i', cents(r.amount), nameKey(r.name).slice(0, 40)].join(':'), n = seen[base] = (seen[base] || 0) + 1; return { date: r.date, name: String(r.name || '').slice(0, 90), amount: cents(r.amount), out: !!r.out, ref: base + ':' + n }; });
  if (!rows.length) refuse('No payments were found in that file.');
  const T = db.transactions, used = new Set(), pairs = [], card = acc.kind === 'card';
  rows.forEach((r) => { const t = T.find((x) => x.ref === r.ref); if (t) { r.here = t.id; used.add(t.id); } });
  rows.forEach((r, i) => { if (!r.here) for (const t of T) { if (used.has(t.id)) continue; const out = t.account_id === acc.id && t.kind !== 'in', inn = t.to_account_id === acc.id || (t.account_id === acc.id && t.kind === 'in'), d = apart(dayOf(t.occurred_at), r.date); if ((r.out ? out : inn) && d <= 5 && (t.amount === r.amount || cents(t.amount + (r.out ? t.fee : -t.fee)) === r.amount)) pairs.push([d - (nameKey(t.payee) && nameKey(r.name).includes(nameKey(t.payee)) ? .5 : 0), i, t.id]); } });
  for (const [, i, id] of pairs.sort((x, y) => x[0] - y[0])) if (!rows[i].here && !used.has(id)) { rows[i].here = id; used.add(id); }
  // a monthly part of something already recorded in full
  if (card) for (const i of db.items) if (i.data && i.data.kind === 'plan') { const t = byId(db, 'transactions', i.data.tx); if (t && t.account_id === acc.id) { const part = DUE.parts(t.amount, Number(i.data.months)); for (const r of rows) if (!r.here && r.out && part.some((v) => Math.abs(v - r.amount) < 1.01)) { r.here = t.id; r.part = true; } } }
  for (const r of rows) if (!r.here) {
    if (card && !r.out && PAYWORD.test(r.name)) { r.pay = true; continue; }
    const rule = db.rules.find((x) => x.category_id && x.match_key === ruleKey(r.name, '')), was = T.find((t) => t.category_id && (t.kind === 'in') === !r.out && nameKey(t.payee) && nameKey(t.payee) === nameKey(r.name)), back = card && !r.out && T.filter((t) => t.kind === 'out' && t.account_id === acc.id && t.amount >= r.amount && dayOf(t.occurred_at) <= r.date && nameKey(t.payee).length > 3 && nameKey(r.name).includes(nameKey(t.payee))).sort((x, y) => when(y.occurred_at) - when(x.occurred_at))[0];
    if (back) { r.refund_of = back.id; continue; }
    const g = guess(r.name), main = g.main && db.categories.find((c) => !c.parent_id && c.name === g.main && c.type === (r.out ? 'spending' : 'income')), sub = main && db.categories.find((c) => c.parent_id === main.id && c.name === g.sub);
    r.category_id = (rule && rule.category_id) || (was && was.category_id) || (sub || main || {}).id || null;
  }
  const days = rows.map((r) => r.date).sort(), first = days[0], last = days[days.length - 1];
  // in the app but not on the statement; the last three days are left out because shops can be slow to send a payment
  const gone = T.filter((t) => t.account_id === acc.id && t.kind === 'out' && !used.has(t.id) && dayOf(t.occurred_at) >= first && apart(dayOf(t.occurred_at), last) > 3 && dayOf(t.occurred_at) < last && !db.items.some((i) => i.data && i.data.kind === 'plan' && i.data.tx === t.id)).map((t) => t.id);
  return { rows, first, last, gone };
}
function addStatement(db, a) {
  const acc = byId(db, 'accounts', a.account_id); if (!acc) refuse('Choose the card or account first.'); let n = 0;
  for (const r of a.rows || []) {
    if (db.transactions.some((t) => t.ref === r.ref)) continue; const base = { occurred_at: r.date + 'T12:00:00+07:00', amount: r.amount, payee: r.name, source: 'statement', ref: r.ref };
    insert(db, 'transactions', Object.assign(base, r.pay ? { kind: 'transfer', account_id: a.pay_from && a.pay_from !== acc.id ? a.pay_from : null, to_account_id: acc.id } : { kind: r.out ? 'out' : 'in', account_id: acc.id, category_id: r.refund_of ? null : r.category_id || null, refund_of: r.refund_of || null, review: r.category_id || r.refund_of ? [] : ['category'] })); n++;
  }
  return n;
}

// ---------- split bills ----------
// Someone pays back. Their oldest open share is settled first; anything extra is saved as a gift.
const sharesOf = (db, person) => db.items.filter((i) => i.data && i.data.kind === 'share' && !i.data.closed && i.data.person === person).map((i) => ({ i, t: byId(db, 'transactions', i.data.tx) })).filter((x) => x.t).sort((a, b) => when(a.t.occurred_at) - when(b.t.occurred_at));
const paidOn = (db, s) => cents(db.transactions.filter((t) => t.kind === 'in' && t.refund_of === s.tx && t.payee === s.person).reduce((a, t) => a + t.amount, 0));
function payBack(db, a) {
  const person = String(a.person || '').trim(); let left = cents(a.amount), owed = 0;
  if (!person || !(left > 0)) refuse('Type how much came back.');
  if (!byId(db, 'accounts', a.account_id)) refuse('Choose the account it came into.');
  const put = (v) => insert(db, 'transactions', Object.assign({ occurred_at: a.at, kind: 'in', account_id: a.account_id, payee: person }, v));
  for (const { i, t } of sharesOf(db, person)) {
    const open = cents(i.data.amount - paidOn(db, i.data)), x = Math.min(open, left); if (!(x > 0)) continue;
    put({ amount: x, refund_of: t.id }); left = cents(left - x); owed = cents(owed + x); if (!(left > 0)) break;
  }
  if (!owed) refuse('Nothing is owed by ' + person + '.');
  if (left > 0) { const gift = db.categories.find((c) => c.type === 'income' && !c.parent_id && c.name === 'Gift'); put({ amount: left, category_id: gift ? gift.id : null, review: gift ? [] : ['category'] }); }
  return { owed, extra: left };
}

// ---------- reminders ----------
// The bills and card bills due in the next days, for the morning email. Off when the owner chose 0 days.
function reminders(db, today) {
  const of = (k) => db.items.filter((i) => i.data && i.data.kind === k).map((i) => Object.assign({}, i.data, { id: i.id })), ahead = (of('prefs')[0] || {}).remind; if (ahead === 0) return [];
  const bal = Object.fromEntries(balances(db, entries(db)).map((b) => [b.account_id, b.balance])), tx = db.transactions.map((t) => ({ id: t.id, kind: t.kind, category_id: t.category_id, amount: t.amount, date: stamp(t.occurred_at).slice(0, 10) })), live = db.accounts.filter((a) => !a.archived), shares = of('share');
  const back = (t) => shares.some((s) => s.tx === t.refund_of && s.person === t.payee), refunded = (id) => db.transactions.filter((t) => t.kind === 'in' && t.refund_of === id && !back(t)).reduce((s, t) => s + t.amount, 0);
  const cards = live.filter((a) => a.kind === 'card').map((c) => {
    const due = (c.details || {}).due, rows = of('plan').flatMap((p) => { const t = byId(db, 'transactions', p.tx); return t && t.account_id === c.id ? DUE.plan(p, Math.max(0, cents(t.amount - refunded(t.id))), due) : []; }), own = live.find((a) => a.kind === 'bank' && a.bank && a.bank === c.bank);
    return { id: c.id, name: c.name, due, owed: Math.max(0, cents(-bal[c.id] - DUE.later(rows, today, due))), own: own && { name: own.name, balance: bal[own.id] } };
  });
  const pockets = db.pockets.map((p) => ({ id: p.id, name: p.name, balance: cents(db.pocket_moves.filter((m) => m.pocket_id === p.id).reduce((s, m) => s + m.amount, 0)) }));
  return DUE.soon(today, ahead == null ? 3 : ahead, { bills: of('bill'), cards, tx, ticks: of('paid'), pockets });
}

// ---------- backup and restore ----------
const dump = (db) => { const out = { app: 'money', version: 1, made_at: stamp() }; for (const t in TABLES) out[t] = db[t]; return out; };
// Everything is checked first. If any part is wrong, nothing changes.
function restore(db, p) {
  if (!p || p.app !== 'money' || p.version !== 1) refuse('This file is not a backup from this app.');
  const next = {};
  for (const t in TABLES) { if (!Array.isArray(p[t])) refuse('This backup is not complete.'); next[t] = p[t].map((r) => Object.assign({ id: newId() }, DEFAULTS[t](), tidy(t, r))); if (new Set(next[t].map((r) => r.id)).size !== next[t].length) refuse('This backup has the same record twice.'); }
  for (const t in TABLES) next[t].forEach((r) => check(next, t, r));
  for (const t in TABLES) db[t] = next[t];
}

// ---------- first use ----------
const START = [
  ['spending', 'Food', ['Meals out', 'Delivery', 'Groceries', 'Coffee', 'Coffee beans', 'Liquor', 'Snacks and desserts', 'Other drinks']],
  ['spending', 'Bills', ['Electricity', 'Water', 'Phone', 'Home internet']],
  ['spending', 'Transportation', ['BTS and MRT', 'Taxi and ride apps', 'Fuel', 'Parking', 'Tolls', 'Car care']],
  ['spending', 'Entertainment', ['Movies', 'Games', 'Concerts and events', 'Nights out', 'Hobbies', 'Books']],
  ['spending', 'Health', ['Doctor and hospital', 'Medicine', 'Dental', 'Vitamins', 'Gym and sports', 'Checkups']],
  ['spending', 'Family', ['Money for parents', 'Things for family', 'Family meals', 'Family health']],
  ['spending', 'Home', ['Condo fee', 'Repairs', 'Furniture', 'Appliances', 'Cleaning and supplies']],
  ['spending', 'Shopping', ['Clothes', 'Shoes and bags', 'Gadgets', 'Online orders']],
  ['spending', 'Personal care', ['Haircut', 'Skincare', 'Massage and spa']],
  ['spending', 'Subscriptions', ['AI tools', 'Music and video', 'Cloud storage', 'Other apps']],
  ['spending', 'Insurance', ['Life', 'Health', 'Home', 'Car', 'Accident']],
  ['spending', 'Education', ['Courses', 'Exams', 'Books and materials', 'Study abroad']],
  ['spending', 'Travel', ['Flights', 'Hotels', 'Local transport', 'Food on trips', 'Activities', 'Visa and travel insurance']],
  ['spending', 'Gifts and donations', ['Presents', 'Weddings and funerals', 'Merit making', 'Charity']],
  ['spending', 'Fees and taxes', ['Bank fees', 'Card annual fees', 'Interest', 'Income tax', 'Fines']],
  ['spending', 'Other', ['Not sorted yet']],
  ['income', 'Salary', ['First half', 'Second half', 'Bonus']],
  ['income', 'Gift', ['From parents', 'From others']],
  ['income', 'Selling things', ['Second-hand items', 'Other sales']],
  ['income', 'Business', ['Sales', 'Services']],
  ['income', 'Lottery and gambling', ['Lottery winnings', 'Other winnings']],
  ['income', 'Interest and dividends', ['Bank interest', 'Stock dividends', 'Fund dividends']],
  ['income', 'Other income', ['Cashback', 'Tax refund', 'Anything else']],
];
function firstUse(db) {
  if (!db.profile.length) insert(db, 'profile', { id: 'me' });
  if (!db.categories.length) START.forEach(([type, name, subs], i) => { const m = insert(db, 'categories', { type, name, sort: i + 1 }); subs.forEach((s, j) => insert(db, 'categories', { type, name: s, parent_id: m.id, sort: j + 1 })); });
}

// ---------- what the screens ask for ----------
const RPC = {
  answer, pay_back: payBack, read_statement: readStatement, add_statement: addStatement, restore_backup: (db, a) => restore(db, a.p),
  export_mine: (db) => dump(db),
};
function change(db, q) {                                                     // one change from the app
  if (q.rpc) { if (!Object.prototype.hasOwnProperty.call(RPC, q.rpc)) refuse('Not known.'); return RPC[q.rpc](db, q.args || {}); }
  if (!Object.prototype.hasOwnProperty.call(TABLES, q.table)) refuse('Not known.');
  const hit = db[q.table].filter((r) => (q.where || []).every(([k, v]) => r[k] === v)).map((r) => r.id);
  if (q.act === 'select') return hit.map((id) => byId(db, q.table, id));
  if (q.act === 'insert') return [].concat(q.values).map((v) => insert(db, q.table, v));
  if (q.act === 'upsert') return [].concat(q.values).map((v) => byId(db, q.table, v.id) ? update(db, q.table, v.id, v) : insert(db, q.table, v));
  if (!(q.where || []).length) refuse('Not known.');                         // never change or delete a whole list
  if (q.act === 'update') return hit.map((id) => update(db, q.table, id, q.values));
  if (q.act === 'delete') { hit.forEach((id) => remove(db, q.table, id)); return hit.length; }
  refuse('Not known.');
}
function everything(db) {
  const by = entries(db), pocket = {}, added = {}; for (const m of db.pocket_moves) { pocket[m.pocket_id] = cents((pocket[m.pocket_id] || 0) + m.amount); if (m.amount > 0 && m.note !== 'Set aside at the start') { const o = added[m.pocket_id] = added[m.pocket_id] || {}, k = stamp(m.at).slice(0, 7); o[k] = cents((o[k] || 0) + m.amount); } }
  return Object.assign({}, db, {
    alerts: db.alerts.filter((a) => a.status === 'review'), balance_gaps: gapsOf(by), account_balances: balances(db, by),
    pocket_balances: db.pockets.map((p) => ({ pocket_id: p.id, balance: pocket[p.id] || 0, added: added[p.id] || {} })),
  });
}
return { change, everything, bankName, with: (l, f) => { ids = [...(l || [])]; made = []; const out = f(); return { out, ids: made }; } }; })();
"use strict";
{
const $ = (s, e = document) => e.querySelector(s), esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (v) => Number(v) || 0, r2 = (v) => Math.round((v + Number.EPSILON) * 100) / 100;
const f0 = (v) => (v < 0 ? "-" : "") + "฿" + Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: 0 });
const f2 = (v) => (v < 0 ? "-" : "") + "฿" + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pad = (n) => String(n).padStart(2, "0"), iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const D = (s) => { const [a, b, c] = s.split("-").map(Number); return new Date(a, b - 1, c); };
const day = (y, m, d) => new Date(y, m, Math.min(d, new Date(y, m + 1, 0).getDate()));
const MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const nice = (s) => { const d = D(s); return d.getDate() + " " + MON[d.getMonth()] + (d.getFullYear() !== today().getFullYear() && Math.abs(d - today()) > 150 * 864e5 ? " " + d.getFullYear() : ""); };
const bkkDay = (t) => new Date(t).toLocaleDateString("sv-SE", { timeZone: "Asia/Bangkok" }), bkkTime = (t) => new Date(t).toLocaleTimeString("en-GB", { timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit" });
const today = () => D(bkkDay(Date.now())); // the date in Bangkok, wherever the phone is
const at = (d, t) => `${d}T${t || "12:00"}:00+07:00`;
const KINDS = [["bank", "Bank account"], ["fixed", "Fixed deposit"], ["wallet", "Wallet"], ["cash", "Cash"], ["investment", "Investment"]];
// Long forms are cut into groups: the heading goes above the field it is named for.
const HEADS = { account: { bank: "So bank emails find it" }, card: { owed: "Its bill", opening: "Spent before this app", target: "Yearly perks", note: "Anything else" }, bill: { every: "When it is due", category_id: "How it is paid" }, salary: { startYear: "Salary before", days: "Paydays" }, pocket: { target: "What it needs", have: "Where the money is" }, policy: { every: "When you pay", cover: "What it covers" }, tax: { pvdPct: "From your salary", rmf: "Funds and others" }, tx: { date: "When", account_id: "Where", note: "Anything else" } };
const F = {
  account: [["name", "Nickname (or leave empty to show the last 4 digits)", "o"], ["kind", "Type", KINDS], ["role", "Used for", [["spend", "Spending"], ["save", "Saving"], ["invest", "Investing"]]], ["balance", "Balance now (baht)", "n"], ["cost", "Money you have put in (baht)", "n"], ["cat", "Category", "ac"], ["bank", "Bank or wallet name, as emails show it", "o"], ["mask", "Last 5 digits of the account number", "o"]],
  asset: [["name", "Name"], ["cat", "Category", "ac"], ["value", "Value now (baht)", "n"]],
  debt: [["name", "Name"], ["value", "Amount you owe (baht)", "n"]],
  card: [["name", "Nickname (or leave empty to show the last 4 digits)", "o"], ["bank", "Bank"], ["mask", "Last digits shown in emails", "o"], ["owed", "Unpaid balance now (baht)", "n"], ["due", "Day the bill is due", "n"], ["opening", "Spent this year before tracking (baht)", "n"], ["openingYear", "Year of that amount", "n"], ["target", "Main spending target per year", "n"], ["targetName", "What the target earns", "o"], ["target2", "Second target per year", "n"], ["target2Name", "What it earns", "o"], ["note", "Notes", "o"]],
  pocket: [["name", "What it is for"], ["target", "How much you need (baht)", "n"], ["due", "Needed by", "od"], ["split", "Set aside each month. Leave empty to work it out from the date", "n"], ["have", "Already set aside now (baht)", "n"], ["account_id", "The money stays in", "ha"]],
  bill: [["name", "Name"], ["amount", "Amount (baht)", "n"], ["every", "Repeats", [["month", "Every month"], ["year", "Every year"]]], ["day", "Day of the month", "n"], ["month", "Month (yearly bills)", [["", "Not yearly"], ...MON.map((m, i) => [String(i + 1), m])]], ["category_id", "Category, so its payment ticks it off", "c"], ["pocket_id", "Paid from a pocket", "pk"], ["group", "Type", [["Bills", "Bill"], ["Subscriptions", "Subscription"], ["Living", "Living costs, an estimate"], ["Home", "Home"], ["Other", "Other"]]]],
  income: [["name", "Name"], ["amount", "Amount (baht)", "n"], ["date", "Date", "d"]],
  salary: [["monthly", "Monthly salary before deductions (baht)", "n"], ["days", "Paydays, such as 25 or 20, 5", "o"], ["dec", "Different last payday in December", "n"], ["startYear", "First year at this salary", "n"], ["prev", "Monthly salary before that year (baht)", "n"]],
  policy: [["name", "Policy name"], ["type", "Type", [["Life", "Life"], ["Health", "Health"], ["Critical illness", "Critical illness"], ["Accident", "Accident"], ["Car", "Car"], ["Home", "Home"], ["Travel", "Travel"]]], ["amount", "Premium (baht)", "p"], ["every", "You pay", [["year", "Every year"], ["month", "Every month"]]], ["day", "Day it is due", "n"], ["month", "Month it is due", [["", "Every month"], ...MON.map((m, i) => [String(i + 1), m])]], ["pocket_id", "Paid from a pocket", "pk"], ["cover", "It pays out up to (baht)", "n"], ["ends", "Cover ends on", "od"], ["note", "Insurer, hotline or policy notes", "o"]],
  tax: [["life", "Life insurance premiums", "n"], ["health", "Health insurance premiums", "n"], ["pvdPct", "Provident fund, % of salary", "n"], ["sso", "Social security per month", "n"], ["rmf", "RMF", "n"], ["esg", "Thai ESG", "n"], ["other", "Other deductions", "n"]],
  plan: [["name", "What you bought"], ["account_id", "Card", "ca"], ["left", "Still left to pay (baht)", "p"], ["months", "Months left", "m"], ["first", "Next installment is due", "d"], ["category_id", "Category", "c"]],
  limit: [["category_id", "What to limit", "c"], ["amount", "Most to spend in a month (baht)", "p"]],
  promo: [["name", "What it covers"], ["category_id", "Category", "c"], ["rate", "Cashback rate, %", "p"], ["cap", "Most you can get in a month (baht)", "p"]],
  prefs: [["min", "The least to keep in your accounts (baht)", "n"]],
  tx: [["dir", "What happened", [["out", "Spend"], ["in", "Receive"], ["transfer", "Transfer between my accounts"]]], ["name", "Paid to or from", "o"], ["amount", "Amount (baht)", "p"], ["date", "Date", "d"], ["time", "Time", "t"], ["account_id", "Account", "a"], ["to_account_id", "Moved to", "a"], ["category_id", "Category", "c"], ["note", "Note", "o"]],
};
const LABEL = { account: "account", asset: "asset", debt: "debt", card: "card", pocket: "pocket", bill: "bill", income: "one-off income", salary: "salary", policy: "insurance", tax: "deductions", tx: "record", limit: "limit", promo: "promotion", prefs: "the least to keep", plan: "installments" };

let about = {}, items = null, tx = [], cats = [], gaps = [], alerts = [], pockets = [], names = [], moves = [], parts = [], plans = [], msg = "", hit = {};
const K = (k) => (items || []).filter((i) => i.kind === k), one = (k) => K(k)[0] || {}, find = (id) => items.find((i) => i.id === id) || tx.find((i) => i.id === id);
const catOf = (id) => cats.find((c) => c.id === id), mainOf = (id) => { const c = catOf(id); return c?.parent_id ? catOf(c.parent_id) : c; };
const catName = (id) => { const c = catOf(id), m = mainOf(id); return !c ? "Not sorted" : c === m ? c.name : m.name + ", " + c.name; };
const accts = () => [...K("account"), ...K("card")], acctName = (id) => find(id)?.name || "";
const mine = (kind, pick) => `<optgroup label="Between my accounts">${accts().map((a) => `<option value="a:${a.id}" ${"a:" + a.id === pick ? "selected" : ""}>My account: ${esc(a.name)}</option>`).join("")}</optgroup>`;
const catOptions = (type, pick, pre = "") => cats.filter((c) => c.type === type && !c.parent_id).map((m) => `<optgroup label="${esc(m.name)}">${[m, ...cats.filter((c) => c.parent_id === m.id)].map((c) => `<option value="${pre}${c.id}" ${c.id === pick ? "selected" : ""}>${c === m ? esc(m.name) + " (general)" : esc(c.name)}</option>`).join("")}</optgroup>`).join("");

// ---------- records ----------
// The same rules run here and at Google. A change shows at once from the copy in this page, then Google saves it and sends back the true records.
// Calls go one at a time, in order. Google makes each record with the ids chosen here, so a call sent twice is kept once.
let fresh = null, base = null, sure = null, pending = [], busy = false, waiting = 0, turn = 0, reading = null;
const ONLY_GOOGLE = ["shortcut", "export_mine", "restore_backup", "read_image", "connect", "disconnect", "leave"], READS = ["shortcut", "export_mine", "read_statement", "read_image", "connect", "disconnect", "leave"];
const send = (q) => new Promise((done) => {
  const fail = (e) => { console.error(e?.message); done({ error: { message: e?.message } }); };
  google.script.run.withFailureHandler(fail).withSuccessHandler((text) => { try { done(JSON.parse(text)); } catch (e) { fail(e); } }).api(q ? JSON.stringify(q) : "");
});
const queued = (q) => new Promise((done) => { pending.push({ q, done }); pump(); });
// While Google saves one change, the next ones wait here and then go together.
async function pump() {
  if (busy || !pending.length) return; busy = true;
  const alone = (x) => !x.q || x.q.act === "select" || READS.includes(x.q.rpc) || ONLY_GOOGLE.includes(x.q.rpc), n = pending.findIndex(alone), go = pending.splice(0, n < 0 ? 50 : n || 1);
  if (go.length === 1) go[0].done(await send(go[0].q)); else { const { all, ...r } = await send({ batch: go.map((x) => x.q) }); go.forEach((x, i) => x.done(all ? { ...r, ...all[i] } : r)); }
  busy = false; pump();
}
const take = (r) => { base = r.state; fresh = r; sure = r; };
const saving = (n) => { waiting += n; document.body.toggleAttribute("data-saving", waiting > 0); };
function call(q) {
  if (!q) { if (reading) return reading; const at = turn; return reading = queued().then((r) => { reading = null; if (r.state && at === turn) take(r); return r; }); }
  const read = q.act === "select" || READS.includes(q.rpc); let here = null;
  if (base && !ONLY_GOOGLE.includes(q.rpc)) try { const db = read ? base : structuredClone(base), made = RULES.with(q.ids, () => RULES.change(db, q)); q.ids = made.ids; here = { data: made.out, state: read ? null : RULES.everything(db) }; } catch { }  // Google gives the answer when this copy cannot
  if (here && read) return Promise.resolve({ data: here.data });
  if (!read) { turn++; saving(1); }
  if (here) { base = here.state; fresh = { state: here.state, about }; }
  const p = queued(q).then((r) => {
    if (!read) saving(-1);
    if (r.state && !waiting && !r.error) { take(r); if (here) quiet(); }
    if (r.error && here) undone(q, r);
    return r;
  });
  return here ? Promise.resolve({ data: here.data }) : p;
}
// Google did not save it: go back to the records it last confirmed, and offer the same change again.
function undone(q, r) {
  const e = r.error; if (r.state) take(r); else if (sure) { base = sure.state; fresh = { ...sure }; } turn++; if (!waiting) call().then(() => fresh && quiet());
  load().catch(() => { }); toast(why(e), () => { const r = call(q); run(r, "Saved"); }, e?.code === "refused" ? "" : "Try again");
}
const from = (table) => {
  const q = (act, values) => { const o = { table, act, values, where: [] }, f = { eq: (k, v) => { o.where.push([k, v]); return f; }, then: (a, b) => call(o).then(a, b) }; return f; };
  return { select: () => q("select"), insert: (v) => q("insert", v), update: (v) => q("update", v), upsert: (v) => q("upsert", v), delete: () => q("delete") };
};
const rpc = (name, args) => call({ rpc: name, args });
const order = (list, ...ks) => [...list].sort((a, b) => { for (const k of ks) if (a[k] !== b[k]) return a[k] < b[k] ? -1 : 1; return 0; });
async function load() {
  if (!fresh) { const r = await call(); if (r.error) throw r.error; }
  if (!fresh) return;
  const S = fresh.state; about = fresh.about || about; fresh = null;
  const A = order(S.accounts, "created_at"), B = S.account_balances, C = order(S.categories, "sort", "name", "id"), T = order(S.transactions, "occurred_at", "id").reverse(), I = S.items, P = order(S.pockets, "name", "id"), PB = S.pocket_balances;
  const bal = Object.fromEntries(B.map((b) => [b.account_id, b])), pb = Object.fromEntries(PB.map((b) => [b.pocket_id, num(b.balance)]));
  items = [
    ...A.filter((a) => !a.archived).map((a) => { const v = num(bal[a.id]?.balance), base = { id: a.id, name: a.name, type: a.kind, bank: a.bank, mask: a.match_digits.join(", ") };
      return a.kind === "card" ? { ...a.details, ...base, kind: "card", owed: -v, balance: v } : a.kind === "asset" ? { ...base, kind: "asset", cat: a.details?.cat || "", value: v, balance: v, since: bal[a.id]?.confirmed_at } : a.kind === "debt" ? { ...base, kind: "debt", value: -v, balance: v } : { ...base, kind: "account", acctKind: a.kind, role: a.use_for, cat: a.details?.cat || "", cost: num(a.details?.cost), costAt: a.details?.costAt || "", balance: v, since: bal[a.id]?.confirmed_at }; }),
    ...I.map((i) => ({ ...i.data, id: i.id }))];
  cats = C; gaps = S.balance_gaps; alerts = order(S.alerts, "received_at"); names = S.profile[0]?.own_names || []; moves = order(S.pocket_moves || [], "at").reverse(); pockets = P.map((p) => ({ ...p, balance: pb[p.id] || 0, added: PB.find((b) => b.pocket_id === p.id)?.added || {}, kind: "pocket" }));
  tx = T.map((t) => ({ ...t, amount: num(t.amount), fee: num(t.fee), date: bkkDay(t.occurred_at), time: bkkTime(t.occurred_at), dir: t.kind, name: t.payee }));
  const byId = Object.fromEntries(tx.map((t) => [t.id, t])), bank = cats.find((c) => c.name === "Bank fees" && c.type === "spending")?.id;
  const SH = K("share"); for (const s of SH) s.got = r2(tx.filter((t) => t.kind === "in" && t.refund_of === s.tx && t.payee === s.person).reduce((a, t) => a + t.amount, 0));
  const theirs = (t) => SH.filter((s) => s.tx === t.id).reduce((a, s) => a + (s.closed ? s.got : num(s.amount)), 0), back = (t) => SH.some((s) => s.tx === t.refund_of && s.person === t.payee);
  // amount: what counts as your spending. full: what the card or account paid.
  const now = iso(today()), refunded = (t) => tx.filter((x) => x.kind === "in" && x.refund_of === t.id && !back(x)).reduce((a, x) => a + x.amount, 0);
  plans = K("plan").filter((p) => byId[p.tx]).map((p) => { const t = byId[p.tx], rows = DUE.plan(p, Math.max(0, r2(t.amount - refunded(t))), find(t.account_id)?.due), left = rows.filter((x) => x.date >= now); return { ...p, t, rows, left: r2(left.reduce((a, x) => a + x.amount, 0)), next: left[0] }; });
  // A purchase in installments counts as spending a part at a time: the first part now, then one on the 1st of each month.
  const spread = (t) => { const p = plans.find((x) => x.tx === t.id), v = r2(t.amount - theirs(t)); if (!p) return [{ date: t.date, cat: t.category_id, amount: v, full: t.amount, acct: t.account_id }]; const d = D(t.date); return DUE.parts(v, num(p.months)).map((a, i) => ({ date: i ? iso(new Date(d.getFullYear(), d.getMonth() + i, 1)) : t.date, cat: t.category_id, amount: a, full: i || p.old ? 0 : t.amount, acct: t.account_id })).filter((x) => x.date <= now || !x.full && x.date === t.date); };
  parts = tx.flatMap((t) => [...(t.kind === "out" ? spread(t) : []), ...(t.fee ? [{ date: t.date, cat: bank, amount: t.fee, full: 0, acct: null }] : []), ...(t.refund_of && byId[t.refund_of] && !back(t) ? [{ date: t.date, cat: byId[t.refund_of].category_id, amount: -t.amount, full: -t.amount, acct: byId[t.refund_of].account_id }] : [])]);
  hit = DUE.hits(K("bill"), tx, now); look();
  render();
}
const why = (e) => e?.code === "refused" ? e.message : "Not saved. Check your connection and try again.";
async function run(p, done) { try { const r = await p; if (r?.error) throw r.error; await load(); if (done) toast(done); return r?.data ?? true; } catch (e) { console.error(e?.code, e?.message); toast(why(e)); return false; } }

// ---------- planning ----------
const pay = (y) => { const s = one("salary"); return num(s.prev) && y < num(s.startYear) ? num(s.prev) : num(s.monthly); };
function tax(y) {
  const t = one("tax"), sal = r2(pay(y) * 12), bon = r2(K("income").filter((i) => i.taxable !== false && D(i.date).getFullYear() === y).reduce((a, i) => a + num(i.amount), 0));
  const inc = sal + bon, pvd = Math.min(r2(sal * num(t.pvdPct) / 100), sal * .15, 500000);
  const rmf = Math.min(num(t.rmf), inc * .3, 500000 - pvd), esg = Math.min(num(t.esg), inc * .3, 300000), ins = Math.min(num(t.life) + Math.min(num(t.health), 25000), 100000);
  const d = [["Employment expenses (50%, up to 100,000)", Math.min(inc * .5, 100000)], ["Personal allowance", 60000], ["Social security", Math.min(num(t.sso) * 12, 10500)], ["Provident fund", pvd], ["Life and health insurance", ins], ["RMF", rmf], ["Thai ESG", esg], ["Other", num(t.other)]];
  const net = Math.max(0, r2(inc - d.reduce((a, x) => a + x[1], 0)));
  let lo = 0, due = 0, rate = 0; const br = [];
  for (const [hi, p] of [[150000, 0], [300000, 5], [500000, 10], [750000, 15], [1e6, 20], [2e6, 25], [5e6, 30], [Infinity, 35]]) { const a = Math.max(0, Math.min(net, hi) - lo); if (a > 0) { br.push([lo, hi, p, a, r2(a * p / 100)]); due += a * p / 100; rate = p; } lo = hi; }
  return { sal, bon, inc, d, net, due: r2(due), br, rate, left: net - (br.at(-1)?.[0] || 0), pvd };
}
const pocketOf = (id) => pockets.find((p) => p.id === id), addedNow = (p) => num(p?.added?.[iso(today()).slice(0, 7)]);
// A pocket is a part of an account that already has a job. Nothing moves in the bank: the app only marks the money.
function need(p) { const n = today(), e = D(p.due), m = Math.max(1, (e.getFullYear() - n.getFullYear()) * 12 + e.getMonth() - n.getMonth()); return Math.ceil(Math.max(0, num(p.target) - p.balance + addedNow(p)) / m); }
const share = (p) => num(p.split) || (num(p.target) && p.due > iso(today()) ? need(p) : 0), splitSum = (from = "") => r2(pockets.reduce((a, p) => a + (p.due && !num(p.split) && from > p.due ? 0 : share(p)), 0)), splitLeft = () => r2(pockets.reduce((a, p) => a + Math.max(0, share(p) - addedNow(p)), 0));
const held = (id) => r2(pockets.filter((p) => p.account_id === id).reduce((a, p) => a + p.balance, 0)), heldNow = () => r2(spenders().reduce((a, x) => a + held(x.id), 0));
// Paydays: "25", or "20, 5" when half comes on the 20th and half on the 5th of the next month.
function paydays(Y, M) { const s = one("salary"), ds = String(s.days || "20, 5").split(/[^0-9]+/).map(Number).filter((d) => d > 0 && d < 32); return (ds.length ? ds : [25]).map((d, i, a) => i && d <= a[0] ? (M === 11 && num(s.dec) ? day(Y, 11, num(s.dec)) : day(Y, M + 1, d)) : day(Y, M, d)); }

const nextPay = (c) => day(c.getFullYear(), c.getMonth(), Math.min(...paydays(c.getFullYear(), c.getMonth()).map((d) => d.getDate())));   // pockets are filled on the first payday in each month
const cardDue = (c) => { const n = today(), d = num(c.due); if (!d) return null; const x = day(n.getFullYear(), n.getMonth(), d); return x >= n ? x : day(n.getFullYear(), n.getMonth() + 1, d); };
const laterOn = (c) => DUE.later(plans.filter((p) => p.t.account_id === c.id).flatMap((p) => p.rows), iso(today()), c.due);   // installments after the next bill
// The card bill goes in two steps: money to your account at the card's bank, then that account pays the card.
function cardBill(c) { const own = K("account").find((a) => a.acctKind === "bank" && a.bank && a.bank === c.bank), from = own ? null : spenders()[0]; const later = laterOn(c), owed = Math.max(0, r2(c.owed - later)); return { own, later, owed, short: own ? Math.max(0, r2(owed - own.balance)) : 0, from: own || from, due: cardDue(c) }; }
// Money already sent to a savings account at the card's bank covers that much of the bill.
const toFund = (c) => { const b = cardBill(c); return b.own && !spenders().includes(b.own) ? Math.max(0, r2(b.owed - Math.max(0, b.own.balance))) : b.owed; };
const spenders = () => K("account").filter((a) => a.role === "spend");
const promoGot = (c, p, ym) => { const base = tx.filter((t) => t.kind === "out" && t.account_id === c.id && t.date.startsWith(ym) && (t.category_id === p.category_id || catOf(t.category_id)?.parent_id === p.category_id)).reduce((a, t) => a + t.amount, 0); return { base, got: Math.min(num(p.cap), r2(base * num(p.rate) / 100)), room: Math.max(0, num(p.cap) * 100 / (num(p.rate) || 1) - base) }; };
function events(from, to) {
  const out = [], s = one("salary"), t = one("tax"), ok = (k, n) => { const m = items.find((i) => i.kind === "paid" && i.key === k + "_" + n); return m ? !m.no : !!hit[k + "_" + n]; }, a = iso(from), b = iso(to);
  const add = (id, name, amount, d, group) => { const x = iso(d); if (x >= a && x <= b && amount) out.push({ key: id + "_" + x, id, name, amount: r2(amount), date: x, group, paid: ok(id, x) }); };
  for (let y = from.getFullYear(), m = from.getMonth() - 1; new Date(y, m, 1) <= to; m++) {
    const c = new Date(y, m, 1), Y = c.getFullYear(), M = c.getMonth();
    if (s.monthly) { const g = pay(Y), net = r2(g - num(t.sso) - r2(g * num(t.pvdPct) / 100) - tax(Y).due / 12), ps = paydays(Y, M), h = r2(net / ps.length); ps.forEach((d, n) => add("sal" + (n + 1), ps.length > 1 ? "Salary, part " + (n + 1) : "Salary", n ? r2(h) : r2(net - h * (ps.length - 1)), d, "Salary")); }
    for (const i of K("bill")) if ((i.every !== "year" || num(i.month) === M + 1) && !(i.since && iso(day(Y, M, num(i.day) || 1)) < i.since)) add(i.id, i.name, -num(i.amount), day(Y, M, num(i.day) || 1), i.group);
    if (splitSum()) { const d = day(Y, M, D(iso(nextPay(c))).getDate()), cm = iso(c).slice(0, 7) === iso(today()).slice(0, 7); add("split", "Into your pockets", -(cm ? splitLeft() || splitSum() : splitSum(iso(c))), d, "Pockets"); if (cm && !splitLeft()) { const e = out.at(-1); if (e?.id === "split") e.paid = true; } }
  }
  for (const c of K("card")) { const b = cardBill(c); if (b.owed > 0 && b.due) add("card" + c.id, c.name, -b.owed, b.due, "Card bill"); }
  for (const p of plans) { const d = DUE.nextDue(iso(today()), find(p.t.account_id)?.due) || iso(new Date(+today() + 30 * 864e5)); for (const x of p.rows) if (x.date > d) add("plan" + p.id, `${p.t.name}, part ${x.n} of ${p.rows.length}`, -x.amount, D(x.date), "Installment"); }
  for (const i of K("income")) add(i.id, i.name, num(i.amount), D(i.date), "Bonus");
  return out.sort((x, y) => x.date < y.date ? -1 : x.date > y.date ? 1 : y.amount - x.amount);
}
const spendCash = () => K("account").filter((a) => a.role === "spend").reduce((s, a) => s + a.balance, 0);
const worth = () => r2([...K("account"), ...K("card"), ...K("asset"), ...K("debt")].reduce((a, i) => a + i.balance, 0) + owedAll());
// Money in pockets is left out from the start, so a bill paid from a pocket only counts for the part the pocket cannot cover.
function project(w = {}) {
  const now = today(), end = new Date(now.getFullYear() + 1, now.getMonth() + 1, 0), pb = Object.fromEntries(pockets.map((p) => [p.id, Math.max(0, p.balance)])); let bal = r2(spendCash() - heldNow());
  const more = []; if (w.once) more.push({ date: w.when > iso(now) ? w.when : iso(now), amount: -w.once, name: "One big purchase" }); if (w.month) for (let k = 1; k <= 12; k++) more.push({ date: iso(new Date(now.getFullYear(), now.getMonth() + k, 1)), amount: -w.month, name: "More each month" });
  const late = events(new Date(now.getFullYear(), now.getMonth(), 1), new Date(+now - 864e5)).filter((e) => !e.paid && e.amount < 0 && e.group !== "Living" && e.date < iso(now)).map((e) => ({ ...e, date: iso(now) })), live = K("bill").filter((b) => b.group === "Living" && b.every !== "year").reduce((a, b) => a + num(b.amount), 0);
  if (live) for (let d = new Date(+now + 864e5); d <= end; d = new Date(+d + 864e5)) more.push({ date: iso(d), amount: -r2(live / new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()), name: "Living", group: "Living" });
  const ev = [...late, ...events(now, end).filter((e) => !e.paid && !(live && e.group === "Living" && find(e.id)?.every !== "year")), ...more].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).map((e) => {
    if (e.group === "Card bill") return { ...e, amount: -toFund(find(e.id.slice(4))) }; if (e.group === "Salary" && w.pay) return { ...e, amount: r2(e.amount * (1 + w.pay / 100)) };
    if (e.group === "Pockets") pockets.forEach((p) => pb[p.id] += share(p)); const p = pocketOf(find(e.id)?.pocket_id); if (p && e.amount < 0) { const x = Math.min(pb[p.id], -e.amount); pb[p.id] = r2(pb[p.id] - x); return { ...e, amount: r2(e.amount + x) }; } return e;
  }), pts = [[iso(now), bal]];
  for (const e of ev) { bal = r2(bal + e.amount); if (pts.at(-1)[0] === e.date) pts.at(-1)[1] = bal; else pts.push([e.date, bal]); }
  pts.push([iso(end), bal]); return { ev, pts, low: pts.reduce((a, p) => p[1] < a[1] ? p : a), end };
}
const cardSpend = (c, y) => (num(c.openingYear) === num(y) ? num(c.opening) : 0) + parts.filter((t) => t.acct === c.id && t.date.startsWith(y)).reduce((a, t) => a + t.full, 0);
const spentIn = (ym) => { const o = {}; for (const t of parts) if (t.date.startsWith(ym)) { const k = mainOf(t.cat)?.name || "Not sorted"; o[k] = (o[k] || 0) + t.amount; } return o; };
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);

const spentOn = (ym, id) => r2(parts.filter((t) => t.date.startsWith(ym) && (!id || t.cat === id || catOf(t.cat)?.parent_id === id)).reduce((a, t) => a + t.amount, 0));
const owedAll = () => Object.values(owedBy()).flat().reduce((a, s) => a + num(s.amount) - s.got, 0);
const owedBy = () => { const o = {}; for (const s of K("share")) if (!s.closed && r2(num(s.amount) - s.got) > 0 && find(s.tx)) (o[s.person] ??= []).push(s); return o; };
const LIVING = ["Living", "Salary", "Bonus"];
// What is left to spend until payday, after everything that already has a job.
function safe() {
  const n = today(), evs = events(new Date(n.getFullYear(), n.getMonth(), 1), new Date(+n + 45 * 864e5)), pay = evs.find((e) => e.group === "Salary" && e.date > iso(n)), until = pay?.date || iso(new Date(n.getFullYear(), n.getMonth() + 1, 1));
  const due = evs.filter((e) => !e.paid && e.amount < 0 && e.date < until && !LIVING.includes(e.group) && e.group !== "Card bill"), over = (e) => Math.max(0, -e.amount - Math.max(0, pocketOf(find(e.id)?.pocket_id)?.balance || 0));
  const x = { cash: spendCash(), min: num(one("prefs").min), cards: r2(K("card").reduce((a, c) => a + toFund(c), 0)), bills: r2(due.filter((e) => e.group !== "Pockets").reduce((a, e) => a + over(e), 0)), held: heldNow(), goals: r2(due.filter((e) => e.group === "Pockets").reduce((a, e) => a - e.amount, 0)), pay, until, days: Math.max(1, Math.round((D(until) - n) / 864e5)) };
  x.left = r2(x.cash - x.held - x.min - x.cards - x.bills - x.goals); return x;
}
const upcoming = (days) => { const n = today(); return events(new Date(n.getFullYear(), n.getMonth(), 1), new Date(+n + days * 864e5)).filter((e) => !e.paid && e.amount < 0 && !["Living", "Pockets"].includes(e.group)); };

// ---------- pieces every screen is made of ----------
// Numbers have their own colours: green is money in or going up, red is minus or over, orange needs a look.
const IC = { back: "M15 5l-7 7 7 7", next: "M9 6l6 6-6 6", plus: "M12 5v14M5 12h14", me: "M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4.5 20.5c.8-4.500 3.800-6.500 7.500-6.500s6.700 2 7.500 6.500", del: "M9 6h11v12H9l-5-6zM12 10l4 4M16 10l-4 4", close: "M6 6l12 12M18 6L6 18", check: "M5 12.500l4.500 4.500L19 7.500", find: "M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0M16 16l4.500 4.500" };
// Pictures: Lucide icons, ISC License, Copyright (c) Lucide Contributors 2022 and Cole Bemis 2013-2022.
const PIC = {"lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "gem": "<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\"/><path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\"/><path d=\"M2 9h20\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>", "bitcoin": "<path d=\"M10 20v2\"/><path d=\"M10 2v2\"/><path d=\"M14 20v2\"/><path d=\"M14 2v2\"/><path d=\"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8\"/>", "map-pinned": "<path d=\"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0\"/><path d=\"M4.474 15h-.197a1 1 0 0 0-.969.753l-1.097 4.35a1.5 1.5 0 0 0 1.444 1.898L20.344 22a1.5 1.5 0 0 0 1.446-1.897l-1.098-4.35a1 1 0 0 0-.969-.753h-.197\"/><circle cx=\"12\" cy=\"8\" r=\"2\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>", "file-up": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M12 12v6\"/><path d=\"m15 15-3-3-3 3\"/>", "scan-line": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 12h10\"/>", "umbrella": "<path d=\"M22 12a10.06 10.06 1 0 0-20 0Z\"/><path d=\"M12 12v8a2 2 0 0 0 4 0\"/><path d=\"M12 2v1\"/>", "arrow-right": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /><path d=\"m21 21-4.3-4.3\" />", "settings": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />", "chart-pie": "<path d=\"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z\" /><path d=\"M21.21 15.89A10 10 0 1 1 8 2.83\" />", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\" /><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\" />", "moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />", "gauge": "<path d=\"m12 14 4-4\" /><path d=\"M3.34 19a10 10 0 1 1 17.32 0\" />", "scroll-text": "<path d=\"M15 12h-5\" /><path d=\"M15 8h-5\" /><path d=\"M19 17V5a2 2 0 0 0-2-2H4\" /><path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\" />", "layers": "<path d=\"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z\" /><path d=\"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65\" /><path d=\"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65\" />", "calendar-range": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /><path d=\"M16 2v4\" /><path d=\"M3 10h18\" /><path d=\"M8 2v4\" /><path d=\"M17 14h-6\" /><path d=\"M13 18H7\" /><path d=\"M7 14h.01\" /><path d=\"M17 18h.01\" />", "plus": "<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />", "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "list": "<path d=\"M3 12h.01\"/><path d=\"M3 18h.01\"/><path d=\"M3 6h.01\"/><path d=\"M8 12h13\"/><path d=\"M8 18h13\"/><path d=\"M8 6h13\"/>", "calendar-check": "<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"m9 16 2 2 4-4\"/>", "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>", "landmark": "<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\"/><line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\"/><line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\"/><line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\"/><line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\"/><polygon points=\"12 2 20 7 4 7\"/>", "banknote": "<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M6 12h.01M18 12h.01\"/>", "piggy-bank": "<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z\"/><path d=\"M2 9v1c0 1.1.9 2 2 2h1\"/><path d=\"M16 11h.01\"/>", "trending-up": "<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\"/><polyline points=\"16 7 22 7 22 13\"/>", "credit-card": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\"/>", "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>", "receipt": "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"/><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"/><path d=\"M12 17.5v-11\"/>", "bus": "<path d=\"M8 6v6\"/><path d=\"M15 6v6\"/><path d=\"M2 12h19.6\"/><path d=\"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/><path d=\"M9 18h5\"/><circle cx=\"16\" cy=\"18\" r=\"2\"/>", "ticket": "<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"/><path d=\"M13 5v2\"/><path d=\"M13 17v2\"/><path d=\"M13 11v2\"/>", "heart-pulse": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/><path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\"/>", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>", "sofa": "<path d=\"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3\"/><path d=\"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/><path d=\"M4 18v2\"/><path d=\"M20 18v2\"/><path d=\"M12 4v9\"/>", "shopping-bag": "<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"/><path d=\"M3 6h18\"/><path d=\"M16 10a4 4 0 0 1-8 0\"/>", "sparkles": "<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>", "repeat": "<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/><path d=\"m7 22-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>", "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/>", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>", "plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"/>", "gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\"/><path d=\"M12 8v13\"/><path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\"/><path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\"/>", "percent": "<line x1=\"19\" x2=\"5\" y1=\"5\" y2=\"19\"/><circle cx=\"6.5\" cy=\"6.5\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"2.5\"/>", "circle-ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M17 12h.01\"/><path d=\"M12 12h.01\"/><path d=\"M7 12h.01\"/>", "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>", "tag": "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "store": "<path d=\"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\"/><path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"/><path d=\"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\"/><path d=\"M2 7h20\"/><path d=\"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\"/>", "clover": "<path d=\"M16.17 7.83 2 22\"/><path d=\"M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12\"/><path d=\"m7.83 7.83 8.34 8.34\"/>", "coins": "<circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M18.09 10.37A6 6 0 1 1 10.34 18\"/><path d=\"M7 6h1v4\"/><path d=\"m16.71 13.88.7.71-2.82 2.82\"/>", "coffee": "<path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/>", "shopping-basket": "<path d=\"m15 11-1 9\"/><path d=\"m19 11-4-7\"/><path d=\"M2 11h20\"/><path d=\"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4\"/><path d=\"M4.5 15.5h15\"/><path d=\"m5 11 4-7\"/><path d=\"m9 11 1 9\"/>", "bike": "<circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"15\" cy=\"5\" r=\"1\"/><path d=\"M12 17.5V14l-3-3 4-3 2 3h2\"/>", "wine": "<path d=\"M8 22h8\"/><path d=\"M7 10h10\"/><path d=\"M12 15v7\"/><path d=\"M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z\"/>", "cookie": "<path d=\"M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5\"/><path d=\"M8.5 8.5v.01\"/><path d=\"M16 15.5v.01\"/><path d=\"M12 12v.01\"/><path d=\"M11 17v.01\"/><path d=\"M7 14v.01\"/>", "cup-soda": "<path d=\"m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8\"/><path d=\"M5 8h14\"/><path d=\"M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0\"/><path d=\"m12 8 1-6h2\"/>", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>", "droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\"/>", "smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>", "wifi": "<path d=\"M12 20h.01\"/><path d=\"M2 8.82a15 15 0 0 1 20 0\"/><path d=\"M5 12.859a10 10 0 0 1 14 0\"/><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"/>", "train-front": "<path d=\"M8 3.1V7a4 4 0 0 0 8 0V3.1\"/><path d=\"m9 15-1-1\"/><path d=\"m15 15 1-1\"/><path d=\"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z\"/><path d=\"m8 19-2 3\"/><path d=\"m16 19 2 3\"/>", "car-taxi-front": "<path d=\"M10 2h4\"/><path d=\"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8\"/><path d=\"M7 14h.01\"/><path d=\"M17 14h.01\"/><rect width=\"18\" height=\"8\" x=\"3\" y=\"10\" rx=\"2\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>", "fuel": "<line x1=\"3\" x2=\"15\" y1=\"22\" y2=\"22\"/><line x1=\"4\" x2=\"14\" y1=\"9\" y2=\"9\"/><path d=\"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18\"/><path d=\"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5\"/>", "circle-parking": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9 17V7h4a3 3 0 0 1 0 6H9\"/>", "car": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/><path d=\"M9 17h6\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/>", "film": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M7 3v18\"/><path d=\"M3 7.5h4\"/><path d=\"M3 12h18\"/><path d=\"M3 16.5h4\"/><path d=\"M17 3v18\"/><path d=\"M17 7.5h4\"/><path d=\"M17 16.5h4\"/>", "gamepad-2": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\"/>", "book-open": "<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>", "pill": "<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z\"/><path d=\"m8.5 8.5 7 7\"/>", "stethoscope": "<path d=\"M11 2v2\"/><path d=\"M5 2v2\"/><path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\"/><path d=\"M8 15a6 6 0 0 0 12 0v-3\"/><circle cx=\"20\" cy=\"10\" r=\"2\"/>", "dumbbell": "<path d=\"M14.4 14.4 9.6 9.6\"/><path d=\"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z\"/><path d=\"m21.5 21.5-1.4-1.4\"/><path d=\"M3.9 3.9 2.5 2.5\"/><path d=\"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z\"/>", "building": "<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M9 22v-4h6v4\"/><path d=\"M8 6h.01\"/><path d=\"M16 6h.01\"/><path d=\"M12 6h.01\"/><path d=\"M12 10h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 10h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 10h.01\"/><path d=\"M8 14h.01\"/>", "shirt": "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\"/>", "package": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/><path d=\"M12 22V12\"/><path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\"/><path d=\"m7.5 4.27 9 5.15\"/>", "scissors": "<circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M8.12 8.12 12 12\"/><path d=\"M20 4 8.12 15.88\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M14.8 14.8 20 20\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>", "chart-line": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"m19 9-5 5-4-4-3 3\"/>", "file-text": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>", "hand-coins": "<path d=\"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\"/><path d=\"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\"/><path d=\"m2 16 6 6\"/><circle cx=\"16\" cy=\"9\" r=\"2.9\"/><circle cx=\"6\" cy=\"5\" r=\"3\"/>", "folder": "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/>", "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"/>", "history": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>", "sheet": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><line x1=\"3\" x2=\"21\" y1=\"9\" y2=\"9\"/><line x1=\"3\" x2=\"21\" y1=\"15\" y2=\"15\"/><line x1=\"9\" x2=\"9\" y1=\"9\" y2=\"21\"/><line x1=\"15\" x2=\"15\" y1=\"9\" y2=\"21\"/>", "mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/>", "bean": "<path d=\"M10.165 6.598C9.954 7.478 9.64 8.36 9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402Z\"/><path d=\"M5.341 10.62a4 4 0 1 0 5.279-5.28\"/>", "hammer": "<path d=\"m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9\"/><path d=\"m18 15 4-4\"/><path d=\"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5\"/>", "music": "<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>", "cloud": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>", "bot": "<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/>", "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/>", "laptop": "<path d=\"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16\"/>", "arrow-left-right": "<path d=\"M8 3 4 7l4 4\"/><path d=\"M4 7h16\"/><path d=\"m16 21 4-4-4-4\"/><path d=\"M20 17H4\"/>", "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>", "circle-help": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>", "headphones": "<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\"/>", "wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>", "file-badge": "<path d=\"M12 22h6a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z\"/><path d=\"M7 16.5 8 22l-3-1-3 1 1-5.5\"/>", "bed-double": "<path d=\"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8\"/><path d=\"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4\"/><path d=\"M12 4v6\"/><path d=\"M2 18h20\"/>", "smile": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 14s1.5 2 4 2 4-2 4-2\"/><line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\"/><line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\"/>", "lamp": "<path d=\"M8 2h8l4 10H4L8 2Z\"/><path d=\"M12 12v6\"/><path d=\"M8 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H8Z\"/>"};
const pic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${PIC[n] || PIC.tag}</svg>`, disc = (n, tone = "blue") => `<span class="disc t-${tone}">${pic(n)}</span>`;
// What you own, in five groups from quickest to slowest to use. Bank accounts, wallets and cash sort themselves; the rest have a category in details.cat.
const GROUPS = { cash: ["Cash and savings", "landmark", "ready now"], inv: ["Investments", "trending-up", "takes a few days"], lock: ["Locked savings", "lock", "locked for now"], prop: ["Property", "house", "slow to sell"], use: ["Things you use", "package", "slow to sell"] };
const ACATS = [["bank", "cash", "Bank accounts", "landmark"], ["fixed", "cash", "Fixed deposits", "clock"], ["wallet", "cash", "Wallets", "wallet"], ["cash", "cash", "Cash", "banknote"], ["funds", "inv", "Funds", "chart-pie"], ["thai", "inv", "Thai stocks", "trending-up"], ["foreign", "inv", "Foreign stocks", "globe"], ["bonds", "inv", "Bonds", "scroll-text"], ["gold", "inv", "Gold", "coins"], ["crypto", "inv", "Crypto", "bitcoin"], ["invother", "inv", "Other investments", "circle-ellipsis"], ["pvd", "lock", "Provident fund", "briefcase"], ["rmf", "lock", "RMF", "umbrella"], ["ssf", "lock", "SSF", "piggy-bank"], ["esg", "lock", "Thai ESG", "target"], ["savelife", "lock", "Savings insurance", "shield"], ["lockother", "lock", "Other locked savings", "circle-ellipsis"], ["condo", "prop", "Condo", "building"], ["house", "prop", "House", "house"], ["land", "prop", "Land", "map-pinned"], ["propother", "prop", "Other property", "circle-ellipsis"], ["car", "use", "Car", "car"], ["tech", "use", "Electronics", "laptop"], ["jewel", "use", "Jewellery and watches", "gem"], ["useother", "use", "Other things", "circle-ellipsis"]];
// A renamed category is kept as an item with its key; one you add is an item of its own.
const acats = (g) => { const own = K("acat"), l = ACATS.map(([id, group, name, icon]) => ({ id, group, name: own.find((o) => o.key === id)?.name || name, icon })); for (const o of own.filter((o) => !o.key)) l.splice(l.findLastIndex((c) => c.group === o.group), 0, { id: o.id, group: o.group, name: o.name, icon: "tag", own: true }); return g ? l.filter((c) => c.group === g) : l; };
const acatId = (x) => x.kind === "account" && x.acctKind !== "investment" ? x.acctKind === "bank" && x.cat === "fixed" ? "fixed" : x.acctKind : acats().some((c) => c.id === x.cat && c.group !== "cash") ? x.cat : "", acatOf = (x) => acats().find((c) => c.id === acatId(x));
const groupOf = (x) => acatOf(x)?.group || (x.kind === "asset" ? "use" : "inv"), holds = () => [...K("account"), ...K("asset")], unsorted = () => holds().filter((x) => !acatId(x));
const acatOptions = (pick, groups) => `<option value="">Not sorted yet</option>` + groups.map((g) => `<optgroup label="${GROUPS[g][0]}">${acats(g).map((c) => `<option value="${esc(c.id)}" ${c.id === pick ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</optgroup>`).join("");
// Investments and locked savings follow what you put in, so something you own turns into one when it is sorted there.
const sorted = (x, cat) => { const g = acats().find((c) => c.id === cat)?.group; return { details: { ...(x.acctKind === "investment" ? { cost: num(x.cost), costAt: x.costAt || "" } : {}), cat }, ...(x.kind === "asset" && ["inv", "lock"].includes(g) ? { kind: "investment", use_for: "invest" } : {}) }; };
// The starting categories have their own picture. A new one takes the picture of the group it is in.
const CATPIC = { "Food": ["utensils", "food"], "Bills": ["receipt", "bill"], "Transportation": ["bus", "move"], "Entertainment": ["ticket", "grey"], "Health": ["heart-pulse", "grey"], "Family": ["users", "grey"], "Home": ["house", "grey"], "Shopping": ["shopping-bag", "shop"], "Personal care": ["sparkles", "grey"], "Subscriptions": ["repeat", "grey"], "Insurance": ["shield", "grey"], "Education": ["graduation-cap", "grey"], "Travel": ["plane", "grey"], "Gifts and donations": ["gift", "grey"], "Fees and taxes": ["percent", "grey"], "Other": ["circle-ellipsis", "grey"], "Salary": ["briefcase", "green"], "Gift": ["gift", "green"], "Selling things": ["tag", "green"], "Business": ["store", "green"], "Lottery and gambling": ["clover", "green"], "Interest and dividends": ["coins", "green"], "Other income": ["circle-ellipsis", "green"] };
const SUBPIC = { "Delivery": "bike", "Groceries": "shopping-basket", "Coffee": "coffee", "Coffee beans": "bean", "Liquor": "wine", "Snacks and desserts": "cookie", "Other drinks": "cup-soda", "Electricity": "zap", "Water": "droplet", "Phone": "smartphone", "Home internet": "wifi", "BTS and MRT": "train-front", "Taxi and ride apps": "car-taxi-front", "Fuel": "fuel", "Parking": "circle-parking", "Tolls": "coins", "Car care": "wrench", "Movies": "film", "Games": "gamepad-2", "Nights out": "wine", "Books": "book-open", "Doctor and hospital": "stethoscope", "Medicine": "pill", "Dental": "smile", "Vitamins": "pill", "Gym and sports": "dumbbell", "Money for parents": "hand-coins", "Things for family": "package", "Family meals": "utensils", "Family health": "heart-pulse", "Condo fee": "building", "Repairs": "hammer", "Furniture": "sofa", "Appliances": "lamp", "Clothes": "shirt", "Gadgets": "headphones", "Online orders": "package", "Haircut": "scissors", "AI tools": "bot", "Music and video": "music", "Cloud storage": "cloud", "Other apps": "smartphone", "Life": "heart", "Health": "heart-pulse", "Home": "house", "Car": "car", "Courses": "laptop", "Books and materials": "book-open", "Study abroad": "plane", "Hotels": "bed-double", "Local transport": "bus", "Food on trips": "utensils", "Visa and travel insurance": "file-badge", "Merit making": "heart", "Charity": "hand-coins", "Bank fees": "landmark", "Card annual fees": "credit-card", "Income tax": "file-text" };
const catDisc = (id) => { const c = catOf(id), m = mainOf(id), p = CATPIC[m?.name] || ["tag", m?.type === "income" ? "green" : "grey"]; return !c ? disc("circle-help", "warn") : disc((c.parent_id && SUBPIC[c.name]) || p[0], ["food", "move", "bill", "shop"][ringIds().indexOf(m.id)] || p[1]); };
// The four main categories, in the order of the ring. Kept by id once one of them is renamed.
const RING = ["Food", "Transportation", "Bills", "Shopping"], ringIds = () => one("ring").ids || RING.map((n) => cats.find((c) => c.name === n && !c.parent_id && c.type === "spending")?.id);
// Each bank keeps its own colour, so a wallet is known at a glance. No logos.
const BANKS = [[/true\s?money|ทรูมันนี่/i, "#C24A08"], [/kbank|kasikorn|k plus|กสิกร/i, "#0E7A33"], [/ttb|tmb|thanachart|ทหารไทย/i, "#1259D6"], [/uob|ยูโอบี/i, "#1B3470"], [/scb|siam commercial|ไทยพาณิชย์/i, "#5B2C91"], [/ktb|krung ?thai|g-?wallet|เป๋าตัง|กรุงไทย/i, "#0877A8"], [/bbl|bangkok bank|กรุงเทพ/i, "#24439B"], [/krungsri|ayudhya|\bbay\b|กรุงศรี/i, "#6E5418"], [/gsb|ออมสิน/i, "#BC1E72"], [/shopee/i, "#C43A1C"], [/line|rabbit/i, "#0A7D45"]];
const tint = (a) => ({ cash: "#56704B", investment: "#4A4D57" })[a.acctKind] || BANKS.find(([re]) => re.test(a.bank || "") || re.test(a.name || ""))?.[1] || "#454954";
const accDisc = (a) => a.kind === "card" ? `<span class="cdt" style="--f:${tint(a)}"></span>` : disc({ wallet: "wallet", cash: "banknote", pocket: "piggy-bank", investment: "trending-up" }[a.acctKind] || "landmark", { wallet: "gold", cash: "green", pocket: "sage", investment: "plum" }[a.acctKind] || (a.role === "save" ? "sky" : "blue"));
const ic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const WD = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "), MONTH = "January February March April May June July August September October November December".split(" ");
const ymOf = (d) => iso(d).slice(0, 7), thisYm = () => ymOf(today()), shift = (ym, k) => ymOf(new Date(+ym.slice(0, 4), +ym.slice(5) - 1 + k, 1)), monthName = (ym) => MONTH[+ym.slice(5) - 1] + (ym.slice(0, 4) === String(today().getFullYear()) ? "" : " " + ym.slice(0, 4));
const daysTo = (s) => Math.round((D(s) - today()) / 864e5), soonWord = (s) => { const n = daysTo(s); return n < -1 ? -n + " days late" : n === -1 ? "1 day late" : n === 0 ? "today" : n === 1 ? "tomorrow" : n < 7 ? "on " + WD[D(s).getDay()] : "on " + nice(s); };
const btn = (t, attrs, look = "glass", x = "") => `<button class="pill ${look}" ${attrs} ${x}>${t}</button>`;
const link = (t, to) => `<button class="txt" data-go="${esc(to)}">${t}</button>`;
const box = (body) => `<div class="box">${body}</div>`, sect = (h, body, side = "", note = "") => `<section><div class="row head"><span class="grow"><h2>${h}</h2>${note ? `<small class="s">${note}</small>` : ""}</span>${side}</div>${box(body)}</section>`;
const item = (o) => `<${o.attrs ? "button" : "div"} class="li" ${o.attrs || ""}>${o.lead || ""}<span class="grow">${o.name}${o.sub ? `<small class="${o.bad === true ? "bad" : o.bad || ""}">${o.sub}</small>` : ""}</span>${o.val != null ? `<span class="val ${o.look || ""}">${o.val}</span>` : ""}${o.more ? ic("next") : ""}</${o.attrs ? "button" : "div"}>`;
const meter = (v, max, o = {}) => { const p = max > 0 ? Math.max(0, Math.min(100, v / max * 100)) : 0; return `<div class="meter ${o.limit ? v > max + .004 ? "over" : p > (o.mark || 100) ? "near" : "" : ""}" role="img" aria-label="${Math.round(max > 0 ? v / max * 100 : 0)} percent"><i ${o.tone ? `class="t-${o.tone}"` : ""} style="width:${p}%"></i>${o.mark ? `<u style="left:${o.mark}%"></u>` : ""}</div>`; };
// Connecting a phone to the app's own page. Only the page behind Google sign-in can do it.
const phoneBox = () => window.PHONE ? sect("This phone", item({ attrs: "data-leave", lead: disc("shield", "ink"), name: "Disconnect this phone", sub: "Removes its key and your last records from it", more: 1 })) : !about.page ? "" :
  sect("Your phone", item({ attrs: "data-connect", lead: disc("shield", "ink"), name: "Connect a phone", sub: "Opens the app without the white bar", more: 1 }) + (about.phones || []).map((p) => item({ attrs: `data-unphone="${esc(p.id)}"`, lead: disc("shield", "green"), name: esc(p.name), sub: `Last used ${nice(p.seen)}`, val: "Disconnect" })).join(""));
async function connectPhone() {
  const r = await call({ rpc: "connect" }); if (r.error) return toast(why(r.error)); const url = about.page + "#" + r.data.code;
  dialog(`<h2>Connect a phone</h2><p class="s">Do this on the phone. The code works once, for 15 minutes.</p><ol class="steps"><li>Tap Copy the code.</li><li>Tap Open the page, then Share, then Add to Home Screen.</li><li>Open the new icon. If it asks for the code, tap Paste.</li></ol><div class="grid2"><button type="button" class="pill glass" data-copy>Copy the code</button><a class="pill black" href="${esc(url)}" target="_blank" rel="noopener">Open the page</a></div><button class="pill quiet wide" value="no" formnovalidate>Close</button>`, () => true);
  $("#dlg").onclick = (e) => { const b = e.target.closest("[data-copy]"); if (b) copy(b, r.data.code); };
}
async function copy(b, text) { try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement("textarea"); t.value = text; b.after(t); t.select(); document.execCommand("copy"); t.remove(); } b.textContent = "Copied"; }
// Banks whose alerts an iPhone can pass on. KBank is left out because its emails are read already.
const scBanks = () => { const l = [...new Set(accts().map((a) => RULES.bankName(a.bank || "", true)).filter((b) => b && b !== "KBank"))]; return l.length ? l.slice(0, 4) : ["ttb", "UOB"]; };
const empty = (h, t, b = "") => `<div class="empty"><h2>${h}</h2><p class="s">${t}</p>${b}</div>`;
const segs = (list, on, attr) => `<div class="segs" role="group">${list.map(([k, t]) => `<button data-${attr}="${esc(k)}" aria-pressed="${k === on}">${t}</button>`).join("")}</div>`;
const ago = (t) => { if (!t) return "never"; const m = Math.round((Date.now() - new Date(t)) / 6e4); return m < 2 ? "just now" : m < 90 ? m + " minutes ago" : m < 2880 ? Math.round(m / 60) + " hours ago" : Math.round(m / 1440) + " days ago"; };
const chip = (t, attrs, on) => `<button class="chip ${on ? "black" : "glass"}" ${attrs} ${on == null ? "" : `aria-pressed="${!!on}"`}>${t}</button>`;
const fig = (v, l, look = "") => `<div><div class="sm s">${l}</div><div class="mid ${look}">${v}</div></div>`;
const top = (h, o = {}) => `<header class="${o.back ? "sub" : ""}">${o.back ? `<button class="rd" data-back aria-label="Back">${ic("back")}</button>` : ""}<h1>${h}</h1>${o.side || (o.back ? '<span class="rd"></span>' : "")}</header>`;
const catChip = (id, attrs, on, t) => chip(catDisc(id) + (t || esc(catShort(id))), attrs, on);
const catShort = (id) => { const c = catOf(id); return !c ? "Not sorted" : c.type === "income" && c.parent_id ? catName(id) : c.name; };
const often = (type) => { const o = {}; for (const t of tx.slice(0, 300)) if (t.category_id && catOf(t.category_id)?.type === type) o[t.category_id] = (o[t.category_id] || 0) + 1; const l = Object.keys(o).sort((a, b) => o[b] - o[a]); return l.length ? l : cats.filter((c) => c.type === type && !c.parent_id).map((c) => c.id); };
const txo = (t) => { const mv = t.kind === "transfer", sh = K("share").filter((s) => s.tx === t.id), back = t.refund_of ? tx.find((x) => x.id === t.refund_of) : null, paidBack = back && K("share").some((s) => s.tx === t.refund_of && s.person === t.payee);
  return { attrs: `data-tx="${t.id}"`, lead: mv ? disc("arrow-left-right", "ivory") : catDisc(back ? back.category_id : t.category_id), name: esc(t.name || (mv ? "Between my accounts" : t.kind === "in" ? catShort(t.category_id) : "No name")), bad: t.review.length ? "warn" : "", sub: t.review.length ? "Needs your answer" : esc(mv ? (acctName(t.account_id) || "Unknown") + " to " + (acctName(t.to_account_id) || "an account to choose") : paidBack ? "Paid you back" : back ? "Refund, " + catShort(back.category_id) : catShort(t.category_id) + (acctName(t.account_id) ? ", " + acctName(t.account_id) : "")) + (sh.length ? `, split with ${sh.length}` : ""), val: (t.kind === "in" ? "+" : mv ? "" : "−") + fx(t.amount), look: t.kind === "in" ? "good" : mv ? "s" : "bad" }; };
// The timeline: a line down the side, a heading for each day, one row for each thing.
const railRow = (o, h = "", side = "") => `<div class="e">${h ? `<span class="when"><span>${h}</span>${side ? `<span>${side}</span>` : ""}</span>` : ""}${o.lead}${o.html || `<${o.attrs ? "button" : "div"} class="ln" ${o.attrs || ""}><span class="grow">${o.name}${o.sub ? `<small class="${o.bad === true ? "bad" : o.bad || ""}">${o.sub}</small>` : ""}</span><span class="val ${o.look || ""}">${o.val ?? ""}</span></${o.attrs ? "button" : "div"}>`}</div>`;
const rail = (groups) => `<div class="rail">${groups.map(([h, side, rows]) => rows.map((o, i) => railRow(o, i ? "" : h, i ? "" : side)).join("")).join("")}</div>`;
const dayWord = (d) => { const n = daysTo(d); return n === 0 ? "Today" : n === -1 ? "Yesterday" : n === 1 ? "Tomorrow" : WD[D(d).getDay()] + " " + D(d).getDate() + " " + MONTH[D(d).getMonth()]; };
const quick = (l) => `<div class="quick">${l.map(([to, p, t]) => `<button data-go="${to}"><span>${pic(p)}</span>${t}</button>`).join("")}</div>`;
const fx = (v) => Number.isInteger(r2(v)) ? f0(v) : f2(v);
const questions = () => [...gaps.map((g) => ({ gap: g })), ...tx.filter((t) => t.review.length).map((t) => ({ t })), ...alerts.map((a) => ({ a }))];
const kindOf = (t) => ["looks_alike", "account", "wallet", "own_account"].find((k) => t.review.includes(k)) || "category";

// One question. Short ones are answered with a tap.
function question(q, n, of) {
  const count = of > 1 ? `<span class="sm s">${n} of ${of}</span>` : "", box = (h, who, sub, v, body) => `<div class="ask"><div class="row"><h2>${h}</h2>${count}</div><div class="row who"><span>${who}<small>${sub}</small></span><span class="mid">${v}</span></div><div class="chips">${body}</div></div>`;
  if (q.gap) { const g = q.gap, v = num(g.gap), l = often(v > 0 ? "income" : "spending").slice(0, 2); return box(v > 0 ? "Money came in. What was it?" : "Money went out. What was it?", esc(acctName(g.account_id)), `${nice(bkkDay(g.since))}, ${bkkTime(g.since)} to ${bkkDay(g.since) === bkkDay(g.until) ? "" : nice(bkkDay(g.until)) + ", "}${bkkTime(g.until)}`, `<span class="${v > 0 ? "good" : "bad"}">${v > 0 ? "+" : "−"}${fx(Math.abs(v))}</span>`, l.map((c) => catChip(c, `data-gapcat="${g.tx_id}|${c}"`)).join("") + chip("My own transfer", `data-gapown="${g.tx_id}"`) + chip("Something else", `data-gappick="${g.tx_id}"`)); }
  if (q.a) return box(/^phone:/.test(q.a.source) ? "Is this a payment?" : "I could not read this email", esc(q.a.subject || "Bank message"), nice(bkkDay(q.a.received_at)), "", `<pre>${esc(q.a.body)}</pre>` + chip("Add it as a payment", `data-fromalert="${q.a.id}"`, true) + chip("Nothing to add", `data-closealert="${q.a.id}"`));
  const t = q.t, k = kindOf(t), who = esc(t.name || "No name"), sub = `${esc(acctName(t.account_id) || "Unknown account")}, ${soonDay(t.date)} ${t.time}`;
  if (k === "looks_alike") return box("Is this the same payment twice?", who, sub, signed(t), chip("Keep both", `data-keep="${t.id}"`, true) + chip("Remove this one", `data-drop="${t.id}"`));
  if (k === "account") return box("Which account was this?", who, sub, signed(t), accts().map((a) => chip(esc(a.name), `data-acct="${t.id}|${a.id}"`)).join(""));
  if (k !== "category") return box(k === "wallet" ? "Is this wallet yours?" : "Is this your own account?", who, sub, signed(t), accts().filter((a) => a.id !== t.account_id && (k !== "wallet" || a.acctKind === "wallet")).slice(0, 4).map((a) => chip(esc(a.name), `data-own="${t.id}|${a.id}"`)).join("") + chip("Someone else’s", `data-pick="${t.id}"`));
  return box("What was this for?", who, sub, signed(t), often(t.kind === "in" ? "income" : "spending").slice(0, 3).map((c) => catChip(c, `data-cat1="${t.id}|${c}"`)).join("") + chip("Something else", `data-pick="${t.id}"`) + (t.kind === "in" ? "" : chip("My own account", `data-ownpick="${t.id}"`)));
}
const signed = (t) => t.kind === "transfer" ? fx(t.amount) : `<span class="${t.kind === "in" ? "good" : "bad"}">${t.kind === "in" ? "+" : "−"}${fx(t.amount)}</span>`;
const soonDay = (s) => { const n = daysTo(s); return n === 0 ? "today" : n === -1 ? "yesterday" : nice(s); };

// ---------- charts ----------
function spendChart(ym, limit) {
  const [y, m] = ym.split("-").map(Number), len = new Date(y, m, 0).getDate(), last = ym === thisYm() ? today().getDate() : len, before = shift(ym, -1), bl = new Date(+before.slice(0, 4), +before.slice(5), 0).getDate();
  const line = (k, n) => { const d = Array(n + 1).fill(0); for (const t of parts) if (t.date.startsWith(k)) { const i = +t.date.slice(8); if (i <= n) d[i] += t.amount; } for (let i = 1; i <= n; i++) d[i] += d[i - 1]; return d; };
  const a = line(ym, last), b = line(before, Math.min(bl, len)), max = Math.max(limit || 0, ...a, ...b, 1) * 1.04, X = (i) => (i - 1) / (len - 1) * 322, Y = (v) => 118 - v / max * 118, path = (d) => d.slice(1).map((v, i) => `${i ? "L" : "M"}${X(i + 1).toFixed(1)} ${Y(v).toFixed(1)}`).join(""), end = a.at(-1);
  return `<svg class="chart" role="img" aria-label="Spending reached ${f0(end)} by day ${last}. The month before was ${f0(b[Math.min(last, b.length - 1)])} by the same day." viewBox="0 -18 322 140">${limit ? `<path d="M0 ${Y(limit)}H322" stroke="var(--mu)" stroke-dasharray="1 5" stroke-linecap="round"/><text x="0" y="${Y(limit) - 6}">Limit ${f0(limit)}</text>` : ""}<path d="${path(b)}" stroke="var(--mu)" stroke-width="1.8"/><path d="${path(a)}V118H0Z" fill="var(--hi)" fill-opacity=".45" stroke="none"/><path d="${path(a)}" stroke="var(--up)" stroke-width="2.6"/><circle cx="${X(last)}" cy="${Y(end)}" r="5" fill="var(--up)" stroke="var(--sf)" stroke-width="2"/></svg><div class="row sm s"><span>1 ${MON[m - 1]}</span><span><i class="key"></i>${MONTH[+before.slice(5) - 1]}</span><span>${len}</span></div>`;
}
function cashChart(p, was) {
  const a = D(p.pts[0][0]), z = p.end, vs = [...p.pts, ...(was?.pts || [])].map((x) => x[1]), mx = Math.max(...vs, 1) * 1.05, mn = Math.min(0, ...vs), X = (s) => (D(s) - a) / (z - a) * 322, Y = (v) => 118 - (v - mn) / (mx - mn) * 118, path = (l) => { let d = `M0 ${Y(l[0][1]).toFixed(1)}`; for (const [s, v] of l.slice(1)) d += `H${X(s).toFixed(1)}V${Y(v).toFixed(1)}`; return d; }, d = path(p.pts), bad = p.low[1] < 0;
  return `<svg class="chart" role="img" aria-label="Your free cash over the next 12 months. The lowest point is ${f0(p.low[1])} on ${nice(p.low[0])}." viewBox="0 -8 322 132">${was ? "" : `<path d="${d}V${Y(mn)}H0Z" fill="var(--hi)" fill-opacity=".45" stroke="none"/>`}<path d="M0 ${Y(0)}H322" stroke="var(--ln)"/>${was ? `<path d="${path(was.pts)}" stroke="var(--mu)" stroke-width="1.5"/>` : ""}<path d="${d}" stroke="var(--${bad ? "dn" : "up"})" stroke-width="2.2"/><circle cx="${X(p.low[0])}" cy="${Y(p.low[1])}" r="5" fill="var(--${bad ? "dn" : "up"})" stroke="var(--sf)" stroke-width="2"/></svg><div class="row sm s"><span>${MON[a.getMonth()]}</span>${was ? '<span><i class="key"></i>Without the change</span>' : `<span>${MON[(a.getMonth() + 6) % 12]}</span>`}<span>${MON[z.getMonth()]}</span></div>`;
}

// This month in one bar: the four main categories, the rest, and what is left of the limit.
const split4 = (ym) => { const tot = spentOn(ym), lim = ym === thisYm() ? fullLimit() : 0, four = ringIds().map((id, i) => [id ? spentOn(ym, id) : 0, ["food", "move", "bill", "shop"][i], catOf(id)?.name]).filter((x) => x[2]), l = [...four, [r2(tot - sum(four.map((x) => x[0]))), "ot", "Others"]]; if (!(tot > 0)) return ""; return `<div class="bar4" aria-hidden="true">${l.filter((x) => x[0] > 0).map((x) => `<i style="flex:${x[0]};background:var(--${x[1]})"></i>`).join("")}${lim > tot ? `<i style="flex:${lim - tot};background:var(--hi)"></i>` : ""}</div><div class="key4">${l.filter((x) => x[0] > 0).map((x) => `<span><i style="background:var(--${x[1]})"></i><span>${esc(x[2])}</span></span>`).join("")}</div>${ym === thisYm() ? `<button class="txt" data-go="limits">${lim ? tot > lim ? `<b class="bad">${f0(tot - lim)} over</b> your ${f0(lim)} limit` : `<b class="good">${f0(lim - tot)} under</b> your ${f0(lim)} limit` : "Set a limit"}</button>` : ""}`; };
// What needs you now, the most urgent first. Each one is a single tap.
function todos(Q) {
  const n = today(), l = [], evs = events(new Date(n.getFullYear(), n.getMonth(), 1), new Date(+n + 14 * 864e5)).filter((e) => !e.paid && e.amount < 0 && e.group !== "Living");
  for (const e of evs) {
    const d = daysTo(e.date), c = e.group === "Card bill" && cardBill(find(e.id.slice(4)));
    if (c?.short > 0) l.push({ at: d, attrs: `data-send="${e.id.slice(4)}"`, lead: accDisc(c.own), name: `Send ${fx(c.short)} to ${esc(c.own.name)}`, sub: `<span>${esc(e.name)} bill</span> <span>due ${nice(e.date)}</span>`, act: "Sent", key: d > 3 ? "" : e.key });
    else if (e.group === "Pockets") { if (d <= 0) l.push({ at: d, attrs: "data-fill", lead: disc("piggy-bank", "sage"), name: "Fill your pockets", sub: `Set aside ${fx(-e.amount)}`, act: "Fill", key: e.key }); }
    else if (d <= 3) { const b = billo(e); l.push({ at: d, attrs: b.attrs, lead: b.lead, name: `Pay ${esc(e.name)}`, sub: `<span class="s">${fx(-e.amount)}</span> <span>${d < 0 ? soonWord(e.date) : "due " + soonWord(e.date)}</span>`, bad: d < 0, act: c ? "See" : "Paid", key: e.key }); }
  }
  l.sort((a, b) => a.at - b.at); if (Q.length) l.splice(l.filter((o) => o.at < 0).length, 0, { attrs: 'data-go="review"', lead: disc("circle-help", "warn"), name: `Answer ${Q.length} ${Q.length === 1 ? "question" : "questions"}`, sub: "The app was not sure about them", act: "Answer" });
  for (const { t, p } of pocketAsks().slice(0, 2)) l.push({ attrs: `data-askpk="${t.id}|${p.id}"`, lead: pkDisc(p), name: `Take ${fx(t.amount)} from the ${esc(p.name)} pocket?`, sub: `You paid ${esc(t.name || "a bill")} ${soonDay(t.date)}`, act: "Answer" });
  if (n.getDate() <= 7 && tx.some((t) => t.date.startsWith(shift(thisYm(), -1)))) l.push({ attrs: 'data-go="month"', lead: disc("scroll-text", "plum"), name: `Read ${MONTH[(n.getMonth() + 11) % 12]} in short`, sub: "Your month in a few sentences", act: "Read" });
  return l;
}
// The sea is your money from today on: payday lifts it, bills and everyday spending lower it.
function sea(fresh) {
  const p = project(), n = today(), pays = p.ev.filter((e) => e.group === "Salary" && e.date > iso(n)), far = (s) => Math.round((D(s) - n) / 864e5), N = pays[0] ? Math.max(14, Math.min(far(pays[0].date) + 16, pays[1] ? far(pays[1].date) - 1 : 99)) : 30, dayAt = (i) => iso(new Date(n.getFullYear(), n.getMonth(), n.getDate() + i));
  const L = []; let k = 0; for (let i = 0; i <= N; i++) { while (p.pts[k + 1] && p.pts[k + 1][0] <= dayAt(i)) k++; L.push(p.pts[k][1]); }
  const low = L.reduce((a, v, i) => v < L[a] ? i : a, 0), mx = Math.max(...L, 1); let S = L.map((v) => fresh ? .5 : Math.max(0, v) / mx); for (let j = 0; j < 2; j++) S = S.map((v, i) => ((S[i - 1] ?? v) + 2 * v + (S[i + 1] ?? v)) / 4);
  const x = (i) => 6 + i / N * 88, y = (i) => 326 - S[i] * 128, P0 = [[-2, y(0)], ...S.map((_, i) => [x(i), y(i)]), [102, y(N)]], sl = P0.slice(1).map((b, i) => (b[1] - P0[i][1]) / (b[0] - P0[i][0])), m = P0.map((_, i) => i && i < sl.length && sl[i - 1] * sl[i] > 0 ? 2 * sl[i - 1] * sl[i] / (sl[i - 1] + sl[i]) : 0), f = (v) => v.toFixed(1);
  let d = `M${f(P0[0][0])} ${f(P0[0][1])}`; for (let i = 1; i < P0.length; i++) { const [a, b] = [P0[i - 1], P0[i]], h = (b[0] - a[0]) / 3; d += `C${f(a[0] + h)} ${f(a[1] + m[i - 1] * h)} ${f(b[0] - h)} ${f(b[1] - m[i] * h)} ${f(b[0])} ${f(b[1])}`; }
  const by = {}; if (!fresh) for (const e of p.ev) { const i = far(e.date); if (i > 0 && i <= N && e.group !== "Living" && Math.abs(e.amount) >= 1 && Math.abs(e.amount) > Math.abs(by[i]?.amount || 0) && !(by[i]?.group === "Salary")) by[i] = { ...e, i }; else if (i > 0 && i <= N && e.group === "Salary") by[i] = { ...e, i }; }
  const got = []; for (const e of Object.values(by).sort((a, b) => (b.group === "Salary") - (a.group === "Salary") || Math.abs(b.amount) - Math.abs(a.amount))) if (got.length < 4 && got.every((g) => Math.abs(x(g.i) - x(e.i)) >= 15) && x(e.i) > 15 && !got.some((g) => g.amount < 0 && x(e.i) > x(g.i) && x(e.i) < x(g.i) + 30 && x(g.i) < 68)) got.push(e);
  const pay = got.find((e) => e.group === "Salary"), big = got.find((e) => e.amount < 0), clear = big && !got.some((g) => x(g.i) > x(big.i) && x(g.i) < x(big.i) + 30) && x(big.i) < 68;
  const mark = (e) => { const c = e.group === "Card bill" ? find(e.id.slice(4)) : null, b = find(e.id); return `<span class="buoy" style="left:${f(x(e.i))}%;top:${f(y(e.i))}px;${c ? `--t:${tint(c)}` : ""}">${e.amount > 0 ? disc(e.group === "Salary" ? "briefcase" : "coins", "in") : c ? `<span class="disc t-card">${pic("credit-card")}</span>` : e.group === "Pockets" ? disc("piggy-bank", "sage") : b?.category_id ? catDisc(b.category_id) : disc("receipt", "blue")}</span>`; };
  const days = fresh ? [] : [[0, "Today", "l"], [N, nice(dayAt(N)), "r"], ...(pay ? [[pay.i, "Payday"]] : []), ...(big ? [[big.i, nice(big.date)]] : [])].filter(([i], j, l) => j < 2 || (x(i) > 24 && x(i) < 74 && l.slice(2, j).every(([o]) => Math.abs(x(o) - x(i)) > 17)));
  const min = num(one("prefs").min), v = L[low], on = nice(dayAt(low));
  return `<div class="sea" role="img" aria-label="${fresh ? "The sea shows your money once you add an account" : `Your free money until ${nice(dayAt(N))}. The lowest point is ${f0(v)} on ${on}.`}"><span class="night" aria-hidden="true"><b style="left:70%;top:34px"></b><b style="left:90%;top:138px"></b><b style="left:64%;top:128px"></b><i></i></span><svg viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sea1)"/><stop offset="1" stop-color="var(--sea2)"/></linearGradient></defs><path d="${d}V400H-2Z" fill="url(#deep)"/><path d="${d}" class="foam"/><g class="surf"><path d="M-2 341C14 335 30 347 51 340S85 335 102 342V400H-2Z" fill="var(--foam)"/><path d="M-2 346C14 340 30 352 51 345S85 340 102 347V400H-2Z" fill="var(--bg)"/></g></svg>
 <svg class="boat" viewBox="-18 -32 36 44" style="top:${f(y(0) - 30)}px" aria-hidden="true"><path d="M-15 0H15L10 9H-10Z" fill="var(--hull)"/><path d="M0-3V-28L14-5Z" fill="#fff"/><path d="M-3-4V-22L-13-5Z" fill="#F4C77B"/><path d="M-1-3V-29" stroke="var(--hull)" stroke-width="1.6"/></svg>${got.map(mark).join("")}${pay ? `<b class="tag good" style="left:${f(x(pay.i))}%;top:${f(y(pay.i) - 40)}px">+${f0(pay.amount)}</b>` : ""}${clear ? `<span class="tag side" style="left:${f(x(big.i))}%;top:${f(y(big.i) - 27)}px">${esc(big.name)}<b class="bad">−${f0(-big.amount)}</b></span>` : ""}${days.map(([i, t, c]) => `<span class="dd ${c || ""}" ${c ? "" : `style="left:${f(x(i))}%"`}>${t}</span>`).join("")}</div>` +
    (fresh ? "" : `<div class="box">${item({ attrs: 'data-go="forecast"', name: v < 0 ? `<b class="bad">You run out on ${nice(dayAt(L.findIndex((q) => q < 0)))}</b>` : `<b>Lowest point ${f0(v)}</b>`, sub: v < 0 ? `Short by ${f0(-v)} at the worst point` : min ? `On ${on}, ${v < min ? "under" : "above"} the ${f0(min)} you keep` : `On ${on}`, bad: v >= 0 && min && v < min ? "warn" : "", more: 1 })}</div>`);
}

// ---------- screens ----------
let route = ["home"], st = { recs: thisYm(), kind: "", q: "", ins: thisYm(), sum: today().getDate() >= 25 ? thisYm() : shift(thisYm(), -1), open: "", only: "", use: "", cats: "spending", cat: "", w: {} }, A = null, U = { off: new Set() };
const TABS = [["home", "house", "Home"], ["records", "arrow-left-right", "Transaction"], ["money", "wallet", "Wallet"], ["assets", "coins", "Asset"]], fullLimit = () => num(K("limit").find((l) => !l.category_id)?.amount);
const billo = (e) => { const b = find(e.id), c = e.group === "Card bill" && cardBill(find(e.id.slice(4))), late = daysTo(e.date) < 0, due = late ? soonWord(e.date) : "Due " + soonWord(e.date) + (daysTo(e.date) < 7 && daysTo(e.date) > 1 ? ", " + nice(e.date) : ""), pk = pocketOf(b?.pocket_id); return { attrs: e.group === "Installment" ? 'data-go="plans"' : `data-ev="${esc(e.key)}"`, lead: e.group === "Installment" ? disc("layers", "ink") : c ? accDisc(find(e.id.slice(4))) : b?.category_id ? catDisc(b.category_id) : disc("receipt", "blue"), name: esc(e.name), bad: late || (c?.short > 0 ? "warn" : ""), sub: c?.short > 0 ? `${due}. Send ${fx(c.short)} more to ${esc(c.own.name)}` : c?.own ? due + ", money is ready" : pk ? `${due}, from the ${esc(pk.name)} pocket` : due, val: fx(-e.amount) }; }, billRow = (e) => item(billo(e));
const limitRow = (l) => { const s = spentOn(thisYm(), l.category_id), a = num(l.amount), n = today(), mark = n.getDate() / new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate() * 100, over = s > a; return `<button class="li col pc" data-form="${l.id}">${l.category_id ? catDisc(l.category_id) : disc("wallet", "blue")}<span class="row"><span>${l.category_id ? esc(catShort(l.category_id)) : "Everything"}</span><span class="val ${over ? "bad" : s / a * 100 > mark ? "warn" : "good"}">${over ? fx(r2(s - a)) + " over" : fx(r2(a - s)) + " left"}</span></span>${meter(s, a, { limit: 1, mark })}<small>${fx(s)} of ${fx(a)}</small></button>`; };
// One account, cut into its pockets and what is free.
const KS = ["k1", "k2", "k3", "k4"], kOf = (p) => KS[pockets.filter((x) => x.account_id === p.account_id).indexOf(p) % 4];
const divided = (a) => { const l = pockets.filter((p) => p.account_id === a.id), f = r2(a.balance - held(a.id)); return `<div class="box div"><button class="li" data-acc="${a.id}">${accDisc(a)}<span class="grow">${esc(a.name)}</span><span class="val">${fx(a.balance)}</span></button><div class="bar tall">${f > 0 ? `<i style="flex:${f};background:var(--up)"></i>` : ""}${l.filter((p) => p.balance > 0).map((p) => `<i style="flex:${p.balance};background:var(--${kOf(p)})"></i>`).join("")}</div><div class="cuts"><div class="cut"><i style="background:var(--${f < 0 ? "dn" : "up"})"></i><span>${f < 0 ? "Short" : "Free"}<b class="${f < 0 ? "bad" : "good"}">${fx(Math.abs(f))}</b></span></div>${l.map((p) => `<div class="cut"><i style="background:var(--${kOf(p)})"></i><span>${esc(p.name)}<b>${fx(p.balance)}</b></span></div>`).join("")}</div>${f < 0 ? '<p class="s bad">Your pockets hold more than the account has. Move some money out of a pocket.</p>' : ""}</div>`; };
const PKPIC = [[/condo|home|house|rent|คอนโด|บ้าน/i, "building"], [/insur|ประกัน/i, "umbrella"], [/trip|travel|flight|japan|เที่ยว|ญี่ปุ่น/i, "plane"], [/study|school|course|abroad|เรียน/i, "graduation-cap"], [/emergency|ฉุกเฉิน|health|สุขภาพ/i, "heart-pulse"], [/tax|ภาษี/i, "file-text"], [/car|รถ/i, "car"], [/gift|wedding|ของขวัญ|แต่งงาน/i, "gift"], [/phone|laptop|gadget|มือถือ/i, "smartphone"], [/family|parent|mom|dad|พ่อ|แม่|ครอบครัว/i, "users"]];
const pkDisc = (p) => disc(PKPIC.find(([re]) => re.test(p.name))?.[1] || "piggy-bank", "sage"), polDisc = (b) => disc({ Life: "heart", Health: "stethoscope", "Critical illness": "heart-pulse", Accident: "shield", Car: "car", Home: "house", Travel: "plane" }[b.type] || "umbrella", "ink");
// A bill that belongs to a pocket was paid, and the pocket has not been told yet.
const pocketAsks = () => Object.entries(hit).map(([k, t]) => ({ t, p: pocketOf(find(k.slice(0, -11))?.pocket_id) })).filter(({ t, p }) => p && p.balance > 0 && daysTo(t.date) > -45 && !moves.some((m) => m.transaction_id === t.id) && !K("nopk").some((x) => x.tx === t.id));
const nextPrem = (b) => { const n = today(); for (let k = 0; k <= 12; k++) { const d = day(n.getFullYear(), n.getMonth() + k, 1), x = iso(day(d.getFullYear(), d.getMonth(), num(b.day) || 1)); if (x >= iso(n) && (b.every !== "year" || num(b.month) === d.getMonth() + 1)) return x; } return iso(n); };
const hasCost = (a) => num(a.cost) > 0 || a.costAt, putIn = (a) => r2(num(a.cost) + tx.filter((t) => t.kind === "transfer" && t.occurred_at > (a.costAt || "")).reduce((s, t) => s + (t.to_account_id === a.id ? t.amount : t.account_id === a.id ? -t.amount : 0), 0)), divs = () => K("div").map((d) => ({ ...d, t: tx.find((t) => t.id === d.tx) })).filter((d) => d.t).sort((a, b) => a.t.date < b.t.date ? 1 : -1);
const total = (l) => `<b class="tot">${fx(r2(l.reduce((a, x) => a + x.balance, 0)))}</b>`;
const P = {
  home() {
    const s = safe(), Q = questions(), until = s.pay ? "payday" : nice(s.until), fresh = !s.cash && !s.pay, todo = todos(Q), read = tx.filter((t) => t.source === "email" && t.date === iso(today()) && !t.review.length);
    const day = fresh ? `<button class="can" data-go="money"><strong>Add your accounts</strong><span>to see what you can spend a day</span></button>` : s.left < 0 ? `<button class="can" data-sum><span>You are short</span><b class="bad">${f0(-Math.floor(s.left))}</b><span><u>until ${until}</u></span></button>` : `<button class="can" data-sum><span>You can spend</span><b class="good">${f0(Math.floor(s.left / s.days))}</b><span><u>a day until ${until}</u></span></button>`;
    return `<div class="hero">${day}<button class="rd" data-go="settings" aria-label="Settings">${pic("settings")}</button></div>${sea(fresh)}` +
      (todo.length ? `<h2 class="nx">${todo.length} ${todo.length === 1 ? "thing" : "things"} to do</h2><div class="box">${todo.map((o) => `<button class="li" ${o.attrs}>${o.lead}<span class="grow">${o.name}<small class="${o.bad ? "bad" : ""}">${o.sub}</small></span><span class="act">${o.act}</span></button>`).join("")}</div>` : `<div class="box clear">${item({ lead: `<span class="tick">${ic("check")}</span>`, name: "Nothing to do today", sub: "It shows here when something needs you" })}</div>`) +
      (read.length ? `<button class="did" data-go="records">${pic("mail")}<span>${read.length} ${read.length === 1 ? "payment" : "payments"} added from email today</span></button>` : "") + P.next(todo);
  },
  // What comes after the things to do.
  next(todo) {
    const n = today(), evs = events(n, new Date(+n + 35 * 864e5)).filter((e) => !e.paid && e.group !== "Living" && !todo.some((o) => o.key === e.key)), g = [];
    for (const e of evs.slice(0, 5)) { const h = dayWord(e.date), o = e.group === "Salary" ? { attrs: 'data-go="payday"', lead: disc("briefcase", "green"), name: "Payday", sub: "After tax", val: "+" + f0(e.amount), look: "good" } : e.group === "Bonus" ? { attrs: `data-form="${e.id}"`, lead: disc("coins", "green"), name: esc(e.name), val: "+" + fx(e.amount), look: "good" } : e.group === "Pockets" ? { attrs: "data-fill", lead: disc("piggy-bank", "sage"), name: "Fill your pockets", sub: pockets.filter(share).map((p) => esc(p.name)).join(", "), val: fx(-e.amount), look: "s" } : { ...billo(e), val: "−" + fx(-e.amount), look: "bad" };
      if (o.sub) o.sub = o.sub.replace(/^Due [^.]*?(?:, \d+ \w+)?(, |\. |$)/, "").replace(/^./, (c) => c.toUpperCase()); if (g.at(-1)?.[0] === h) g.at(-1)[2].push(o); else g.push([h, "", [o]]); }
    return `<h2 class="nx">Coming up</h2>` + quick([["bills", "calendar-check", "Bills"], ["payday", "briefcase", "Payday"], ["pockets", "piggy-bank", "Pockets"], ["forecast", "chart-line", "12 months"]]) + (g.length ? rail(g) : empty("Nothing coming up", "Add your salary and bills, and they show here before they are due.", btn("Add a bill", 'data-new="bill"', "black")));
  },
  review() { const Q = questions(); return top(Q.length ? `${Q.length} to answer` : "All sorted", { back: 1 }) + (Q.length ? `<p class="s">An answer is remembered, so the same shop or person is filed next time.</p><div class="asks">${Q.map((q) => question(q, 1, 1)).join("")}</div>` : empty("Nothing needs your answer", "Anything the app is unsure about waits here.")); },
  records() {
    const ms = [...new Set([thisYm(), ...tx.map((t) => t.date.slice(0, 7))])].sort().reverse();
    return top("Transaction", { back: route.length > 1 }) + (route.length > 1 ? "" : `<div class="tri">${[["insights", "chart-pie", "Report"], ["upload", "file-up", "Upload"], ["owed", "users", "Owed to you"]].map(([k, p, t]) => `<button class="pill glass" data-go="${k}">${pic(p)}${t}</button>`).join("")}</div>`) +
      `<label class="find">${pic("search")}<input id="q" type="search" placeholder="Name, category or note" aria-label="Search" value="${esc(st.q)}"></label><div class="scroll">${st.acct ? chip(`${accDisc(find(st.acct))}${esc(acctName(st.acct))} ✕`, 'data-acct0 aria-label="Show every account"') : ""}${st.only ? chip(`${catDisc(st.only)}${esc(catShort(st.only))} ✕`, 'data-only="" aria-label="Show every category"') : ""}${ms.map((m) => chip(m === thisYm() ? "This month" : MON[+m.slice(5) - 1] + (m.slice(0, 4) === thisYm().slice(0, 4) ? "" : " " + m.slice(0, 4)), `data-month="${m}"`, st.recs === m)).join("")}${chip("All", 'data-month=""', st.recs === "")}</div>
 ${segs([["", "All"], ["out", "Spend"], ["in", "Receive"], ["transfer", "Transfer"]], st.kind, "kind")}<div id="list"></div>`;
  },
  insights() {
    const ym = st.ins, sp = spentIn(ym), pv = spentIn(shift(ym, -1)), tot = r2(sum(sp)), before = r2(sum(pv)), e = Object.entries(sp).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]), mx = e[0]?.[1] || 1, inn = r2(tx.filter((t) => t.kind === "in" && !t.refund_of && t.date.startsWith(ym)).reduce((a, t) => a + t.amount, 0));
    return top("Spending report", { back: 1, side: `<button class="rd" data-go="month" aria-label="Summary in words">${pic("scroll-text")}</button>` }) + `<div class="row step"><button class="rd" data-ins="-1" aria-label="Month before">${ic("back")}</button><b>${monthName(ym)}</b><button class="rd" data-ins="1" aria-label="Month after" ${ym >= thisYm() ? "disabled" : ""}>${ic("next")}</button></div><div class="big2">${fx(tot)}</div><p>${ym === thisYm() ? "spent so far" : before ? (tot > before ? `<b class="bad">▲ ${fx(r2(tot - before))} more</b> than ` : `<b class="good">▼ ${fx(r2(before - tot))} less</b> than `) + MONTH[+shift(ym, -1).slice(5) - 1] : "spent"}. <b class="good">+${fx(inn)}</b> came in.</p>` + split4(ym) + sect("Day by day", spendChart(ym, fullLimit())) +
      sect("By category", e.map(([k, v]) => { const id = cats.find((c) => c.name === k && c.type === "spending" && !c.parent_id)?.id, open = st.open === k, subs = open ? cats.filter((c) => c.parent_id === id || c.id === id).map((c) => [c, r2(parts.filter((t) => t.date.startsWith(ym) && t.cat === c.id).reduce((a, t) => a + t.amount, 0))]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]) : []; const d = r2(v - (pv[k] || 0));
        return `<button class="li col pc" data-open="${esc(k)}" aria-expanded="${open}">${catDisc(id)}<span class="row"><span>${esc(k)}</span><span class="val">${fx(r2(v))}</span></span>${meter(v, mx, { tone: (CATPIC[k] || ["", "grey"])[1] })}<small>${Math.round(v / tot * 100)}%${pv[k] ? `, ${Math.abs(d) < 1 ? "the same as" : (d > 0 ? `<b class="bad">▲ ${f0(d)} more</b> than` : `<b class="good">▼ ${f0(-d)} less</b> than`)} ${MONTH[+shift(ym, -1).slice(5) - 1]}` : ""}</small></button>${open ? `<div class="subs">${subs.map(([c, x]) => item({ lead: catDisc(c.id), name: c.id === id ? "Not split further" : esc(c.name), val: fx(x) })).join("") || ""}</div>` : ""}`; }).join("") || '<p class="s">No spending recorded in this month.</p>');
  },
  month() {
    const ym = st.sum, now = ym === thisYm(), M = MONTH[+ym.slice(5) - 1], pm = shift(ym, -1), PM = MONTH[+pm.slice(5) - 1], n = today(), daysLeft = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate() - n.getDate(), a = spentIn(ym), b = spentIn(pm), tot = r2(sum(a)), was = r2(sum(b)), lim = fullLimit(), good = (t) => `<b class="good">${t}</b>`, bad = (t) => `<b class="bad">${t}</b>`;
    const inn = r2(tx.filter((t) => t.kind === "in" && !t.refund_of && t.date.startsWith(ym)).reduce((x, t) => x + t.amount, 0)), kept = r2(inn - tot), d = was ? Object.keys({ ...a, ...b }).map((k) => [k, r2((a[k] || 0) - (b[k] || 0))]).sort((x, y) => y[1] - x[1]) : [], up = d[0], dn = d.at(-1), aside = new Set(K("account").filter((x) => !spenders().includes(x)).map((x) => x.id)), own = new Set(K("card").map((c) => c.id));
    const saved = r2(tx.filter((t) => t.kind === "transfer" && t.date.startsWith(ym)).reduce((x, t) => x + (aside.has(t.to_account_id) && !aside.has(t.account_id) ? t.amount : aside.has(t.account_id) && !aside.has(t.to_account_id) ? -t.amount : 0), 0)), most = tx.filter((t) => t.kind === "out" && t.date.startsWith(ym)).sort((x, y) => y.amount - x.amount)[0];
    const say = !tot && !inn ? [] : [`${now ? `So far in ${M} you have spent` : `In ${M} you spent`} <b>${f0(tot)}</b>${was && !now ? tot > was ? `, ${bad(f0(tot - was) + " more")} than in ${PM}` : `, ${good(f0(was - tot) + " less")} than in ${PM}` : now && daysLeft ? `, with ${daysLeft} ${daysLeft === 1 ? "day" : "days"} to go` : ""}.`,
      lim ? tot > lim ? `That is ${bad(f0(tot - lim) + " over")} your ${f0(lim)} limit.` : `That is ${good(f0(lim - tot) + " under")} your ${f0(lim)} limit.` : "",
      inn ? kept >= 0 ? `${good("+" + f0(inn))} came in, so you kept ${good(f0(kept))}, or ${Math.round(kept / inn * 100)}% of it.` : `${good("+" + f0(inn))} came in, so you spent ${bad(f0(-kept) + " more")} than you received.` : "",
      saved > 0 ? `You moved ${good(f0(saved))} into savings${K("card").length ? " and card accounts" : ""}.` : "",
      !now && up?.[1] >= 50 ? `${esc(up[0])} went up the most, by ${bad(f0(up[1]))}${dn?.[1] <= -50 ? `, and ${esc(dn[0])} went down by ${good(f0(-dn[1]))}` : ""}.` : "", most ? `Your biggest payment was ${esc(most.name || catShort(most.category_id))}, <b>${f0(most.amount)}</b>.` : ""].filter(Boolean);
    return top("Summary", { back: 1 }) + `<div class="row step"><button class="rd" data-sum1="-1" aria-label="Month before">${ic("back")}</button><b>${monthName(ym)}</b><button class="rd" data-sum1="1" aria-label="Month after" ${now ? "disabled" : ""}>${ic("next")}</button></div>` + (say.length ? `<div class="box tell">${say.map((t) => `<p>${t}</p>`).join("")}</div>` : empty("No records in this month", "Choose another month.")) + `<button class="txt wide" data-only2="${ym}" data-go="insights">See the report</button>`;
  },
  limits() {
    const l = K("limit").sort((a, b) => !!a.category_id - !!b.category_id), miss = ringIds().filter((id) => id && !l.some((x) => x.category_id === id));
    return top("Spending limits", { back: 1, side: `<button class="rd" data-new="limit" aria-label="Add a limit">${ic("plus")}</button>` }) + (l.length ? sect("This month", l.map(limitRow).join(""), "", "The mark on each bar shows today.") : `<p class="s">Set the most you want to spend in a month, in total or for one category.</p>`) + (miss.length || !fullLimit() ? sect("No limit yet", (fullLimit() ? "" : item({ attrs: 'data-lim="all"', lead: disc("wallet", "blue"), name: "Everything together", val: "Set", look: "s", more: 1 })) + miss.map((id) => item({ attrs: `data-lim="${id}"`, lead: catDisc(id), name: esc(catShort(id)), sub: `${fx(spentOn(thisYm(), id))} spent this month`, val: "Set", look: "s", more: 1 })).join("")) : "");
  },
  subs() {
    const f = foundSubs(), l = K("bill").filter((b) => b.group === "Subscriptions"), m = r2(l.reduce((a, x) => a + (x.every === "year" ? num(x.amount) / 12 : num(x.amount)), 0));
    return top("Subscriptions", { back: 1, side: `<button class="rd" data-newsub aria-label="Add a subscription">${ic("plus")}</button>` }) + `<div class="big2">${fx(m)}</div><p class="s">a month, or ${fx(r2(m * 12))} a year</p>` +
      (f.length ? `<section><div class="row head"><h2>Found in your records</h2></div>${f.map((x) => `<div class="ask"><div class="row"><h2>Is this a subscription?</h2></div><div class="row who"><span>${esc(x.name)}<small>${x.n} payments, about a month apart</small></span><span class="mid bad">−${fx(x.amount)}</span></div><div class="chips">${chip("Yes, add it", `data-addsub="${esc(x.key)}"`, true)}${chip("No", `data-notsub="${esc(x.key)}"`)}</div></div>`).join("")}</section>` : "") +
      sect("Yours", l.map((x) => item({ attrs: `data-form="${x.id}"`, lead: x.category_id ? catDisc(x.category_id) : disc("repeat", "grey"), name: esc(x.name), sub: x.every === "year" ? `Every year, ${num(x.day)} ${MON[num(x.month) - 1] || ""}` : `Every month, day ${num(x.day)}`, val: fx(num(x.amount)), more: 1 })).join("") || '<p class="s">None added yet. A payment that repeats every month for three months is suggested here.</p>');
  },
  plans() {
    const live = plans.filter((p) => p.left), done = plans.filter((p) => !p.left), left = r2(live.reduce((a, p) => a + p.left, 0)), m = r2(live.reduce((a, p) => a + p.next.amount, 0)), last = live.map((p) => p.rows.at(-1).date).sort().at(-1);
    return top("Installments", { back: 1, side: K("card").length ? `<button class="rd" data-new="plan" aria-label="Add installments">${ic("plus")}</button>` : "" }) + (live.length ? `<div class="big2 bad">${fx(left)}</div><p>still to pay, ${fx(m)} in the next bills. The last part is due ${nice(last)}.</p>` + sect("Paying now", live.map(planRow).join("")) : K("card").length ? empty("No installments", "Add one you are paying now, or open a card payment and choose Pay in parts.", btn("Add installments", 'data-new="plan"', "black")) : empty("Add a card first", "Installments belong to a card.", btn("Add a card", 'data-new="card"', "black"))) + (done.length ? sect("Finished", done.map(planRow).join("")) : "");
  },
  remind() {
    const n = remindDays(), t = iso(today()), ex = (k) => DUE.soon(t, k, dueInput()), l = ex(n || 3).length ? ex(n || 3) : ex(40).slice(0, 1), m = l.length ? DUE.letter(l, t) : null;
    return top("Email reminders", { back: 1 }) + `<p class="s">The app emails you, and only you, at about 8:00 in the morning. You get one email before each payment is due and one more on the day if it is still not paid.</p>` + sect("How early", segs([["0", "Off"], ["1", "1 day"], ["3", "3 days"], ["5", "5 days"], ["7", "7 days"]], String(n), "remind")) + (m ? sect("What it will say", `<h3>${esc(m.subject)}</h3><p class="mailb">${esc(m.body)}</p>`) : "");
  },
  shortcut() {
    const s = about.shortcut, h = top("iPhone Shortcut", { back: 1 }), l = [...scBanks(), "screen"], k = l.includes(st.sc) ? st.sc : l[0], scr = k === "screen", seen = s?.seen?.[k], bank = esc(k);
    if (!s) return h + empty("Add payments without typing", "Your iPhone can pass on bank alerts, or read a payment from your screen. First the app makes a private link. It can only add payments, never read your records.", btn("Make my link", "data-scon", "black"));
    const step = (t, b = "") => `<li>${t}${b}</li>`;
    return h + segs(l.map((x) => [x, x === "screen" ? "Screen" : esc(x)]), k, "sc") + `<p class="s lead">${scr ? "Double-tap the back of your iPhone on a payment screen, and the app reads the amount." : `Each time ${bank} sends an alert, the payment is added by itself.`}</p>` +
      `<div class="box"><ol class="steps go">` + step("Copy your link", `<button class="pill black wide" data-sccopy="${esc(k)}">Copy the link</button>`) + step("Start a new shortcut", window.PHONE ? '<a class="pill glass wide" href="shortcuts://create-shortcut">Open Shortcuts</a>' : "<small>Open this page on your iPhone to do this with one tap.</small>") +
      (scr ? step("Search and add <b data-raw>Take Screenshot</b>, then <b data-raw>Extract Text from Image</b>") : step(`Under Automation, add <b data-raw>Notification</b> and choose the ${bank} app`)) +
      step("Search and add <b data-raw>Get Contents of URL</b>, then paste the link") + step("Open its arrow and set Method to <b data-raw>POST</b>") + step(`Tap <b data-raw>Add new field</b>, then <b data-raw>Text</b>. Type <b data-raw>text</b> as the name, and ${scr ? "choose <b data-raw>Text from Image</b> as the value" : "choose <b data-raw>Notification</b>, then <b data-raw>Body</b>, as the value"}`) +
      step("Press play once and allow the connection") + (scr ? step("In iPhone Settings, open Accessibility, Touch, Back Tap, Double Tap, and choose your shortcut") : step("Turn the automation on")) + "</ol></div>" +
      `<div class="box one">${item({ lead: disc(seen ? "shield" : "bell", seen ? "green" : "ink"), name: seen ? "Connected" : "Nothing received yet", sub: seen ? `Last heard ${ago(seen)}` : "Press play in the shortcut, then come back here" })}</div>` +
      `<p class="s lead">${scr ? "You check each one before it is saved." : "Clear purchases are saved at once. Anything unclear waits on Home for your answer. Codes and passwords are never kept."}</p><p class="after">${btn("Turn off and remove the link", "data-scoff", "quiet wide")}</p>`;
  },
  payday() {
    const s = safe(), n = today(); if (!s.pay) return top("Payday", { back: 1 }) + empty("No salary yet", "Add your salary to see how to divide it.", btn("Add salary", 'data-new="salary"', "black"));
    const evs = events(n, new Date(+n + 75 * 864e5)), nxt = evs.find((e) => e.group === "Salary" && e.date > s.until)?.date || iso(new Date(+D(s.until) + 30 * 864e5)), own = evs.filter((e) => !e.paid && e.date >= s.until && e.date < nxt && e.amount < 0 && e.group !== "Living" && !pocketOf(find(e.id)?.pocket_id)).map((e) => e.group === "Card bill" ? { ...e, amount: -toFund(find(e.id.slice(4))) } : e).filter((e) => e.amount), pk = own.find((e) => e.group === "Pockets"), bs = own.filter((e) => e.group !== "Pockets"), t = r2(own.reduce((a, e) => a - e.amount, 0)), left = r2(s.pay.amount - t), d = Math.max(1, Math.round((D(nxt) - D(s.until)) / 864e5));
    return top("Payday plan", { back: 1 }) + `<div class="big2">${f0(s.pay.amount)}</div><p>arrives ${soonWord(s.until)} and lasts until ${nice(nxt)}</p><div class="bar"><i style="flex:${Math.max(t, 1)}"></i><i class="me" style="flex:${Math.max(left, 1)}"></i></div><div class="row sm"><span>${f0(t)} has a job</span><span class="${left < 0 ? "bad" : "good"}">${left < 0 ? f0(-left) + " short" : f0(left) + " to live on"}</span></div>` +
      (pk ? sect("Set aside first", pockets.filter(share).map((p) => item({ lead: pkDisc(p), name: esc(p.name), sub: "Pocket", val: fx(share(p)) })).join("") + `<p class="after">${btn(`Mark ${fx(-pk.amount)} for pockets`, "data-fill", "black wide")}</p>`) : "") +
      sect("Bills until " + nice(nxt), bs.map(billRow).join("") || '<p class="s">No bills in this time.</p>') + sect("What is left", item({ lead: disc("wallet", "blue"), name: "To live on", sub: `${d} days`, val: `${f0(Math.max(0, left / d))} a day` }));
  },
  bills() {
    const n = today(), from = new Date(n.getFullYear(), n.getMonth(), 1), all = events(from, new Date(+n + 45 * 864e5)).filter((e) => e.amount < 0 && !["Living", "Pockets"].includes(e.group)), todo = all.filter((e) => !e.paid), done = all.filter((e) => e.paid && e.date <= iso(new Date(+n + 12 * 864e5))), b = K("bill");
    const sub = K("bill").filter((x) => x.group === "Subscriptions"), fs = foundSubs(); return top("Bills", { back: 1, side: `<button class="rd" data-new="bill" aria-label="Add a bill">${ic("plus")}</button>` }) + (b.length || all.length ? ([...new Set(todo.map((e) => e.date.slice(0, 7)))].map((m) => { const l = todo.filter((e) => e.date.startsWith(m)); return sect("To pay in " + MONTH[+m.slice(5) - 1], l.map(billRow).join(""), `<b class="tot">${fx(r2(l.reduce((a, e) => a - e.amount, 0)))}</b>`); }).join("") || sect("To pay", '<p class="s">Everything is paid.</p>')) + (done.length ? sect("Already paid", done.map((e) => item({ attrs: `data-ev="${esc(e.key)}"`, lead: `<span class="tick">${ic("check")}</span>`, name: esc(e.name), sub: hit[e.key] ? "Matched to " + esc(hit[e.key].name || "a payment") + ", " + nice(hit[e.key].date) : "Ticked by you", val: fx(hit[e.key]?.amount ?? -e.amount) })).join("")) : "") +
      [["month", "Every month"], ["year", "Every year"]].map(([k, h]) => { const l = b.filter((x) => (x.every === "year") === (k === "year")).sort((a, c) => num(a.month) - num(c.month) || num(a.day) - num(c.day)); return l.length ? sect(h, l.map((x) => item({ attrs: `data-form="${x.id}"`, lead: x.category_id ? catDisc(x.category_id) : disc(x.group === "Living" ? "wallet" : "receipt", x.group === "Living" ? "gold" : "blue"), name: esc(x.name), sub: k === "year" ? `${num(x.day)} ${MON[num(x.month) - 1] || ""}` : `Day ${num(x.day)}${x.group === "Living" ? ", an estimate" : ""}`, val: fx(num(x.amount)), more: 1 })).join(""), `<span class="sm s">${fx(r2(l.reduce((a, x) => a + num(x.amount), 0)))}</span>`) : ""; }).join("") : empty("No bills yet", "Add rent, phone, condo fee or insurance. A payment in the same category ticks the bill off for you.", btn("Add a bill", 'data-new="bill"', "black"))) + sect("Paid little by little", item({ attrs: 'data-go="subs"', lead: disc("repeat", "grey"), name: "Subscriptions", bad: fs.length ? "warn" : "", sub: fs.length ? `${fs.length} found that you have not added` : `${sub.length} added`, val: fx(r2(sub.reduce((a, x) => a + (x.every === "year" ? num(x.amount) / 12 : num(x.amount)), 0))), more: 1 }) + item({ attrs: 'data-go="plans"', lead: disc("layers", "ink"), name: "Card installments", sub: "Still to pay", val: fx(r2(plans.reduce((a, p) => a + p.left, 0))), more: 1 }));
  },
  forecast() {
    const w = st.w, on = w.once || w.month || w.pay, p0 = project(), p = on ? project(w) : p0, mm = {}, min = num(one("prefs").min); let bal = p.pts[0][1]; for (const e of p.ev) { const r = mm[e.date.slice(0, 7)] ??= { in: 0, out: 0, end: 0 }; bal = r2(bal + e.amount); r.end = bal; if (e.amount > 0) r.in += e.amount; else r.out -= e.amount; }
    const fell = p.pts.find((x) => x[1] < min), say = !on ? "" : p.low[1] < 0 ? `<b class="bad">You would run out</b> on ${nice(p.pts.find((x) => x[1] < 0)[0])}, short by ${f0(-p.low[1])} at the worst point.` : fell && min ? `<b class="warn">It works, but only just.</b> You would go under the ${f0(min)} you want to keep on ${nice(fell[0])}.` : `<b class="good">You can afford it.</b> Your lowest point would be ${f0(p.low[1])}, on ${nice(p.low[0])}.`, inp = (k, l, t = 'type="number" inputmode="decimal" placeholder="0"') => `<label>${l}<input data-w="${k}" ${t} value="${esc(w[k] || "")}"></label>`;
    return top("Next 12 months", { back: 1 }) + `<div class="big2 ${p.low[1] < 0 ? "bad" : "good"}">${f0(p.low[1])}</div><p>is your lowest point, on ${nice(p.low[0])}</p>` + sect("Your free cash", cashChart(p, on ? p0 : null)) +
      sect("What if", `<div class="wf">${inp("once", "Buy something for (baht)")}${inp("when", "On", 'type="date"')}${inp("month", "Spend more each month (baht)")}${inp("pay", "Pay rise, %")}</div>${say ? `<p class="verdict" aria-live="polite">${say}</p>` : ""}`, on ? '<button class="txt" data-wclear>Clear</button>' : "", "Try a change. Nothing is saved.") +
      sect("Month by month", Object.entries(mm).map(([k, r]) => item({ name: monthName(k), sub: `${r.in ? `<span class="good">+${f0(r.in)}</span> ` : ""}<span class="bad">−${f0(r.out)}</span>`, val: f0(r.end), look: r.end < 0 ? "bad" : "" })).join("")) + '<p class="sm s after">Counts your salary, bills, installments, pockets and today’s card debt. Money already in pockets is left out. Everyday spending is counted only if you add it as a bill of the type “Living costs”.</p>';
  },
  tax() {
    const n = today(), y = n.getMonth() === 11 ? n.getFullYear() + 1 : n.getFullYear(), t = tax(y), i = one("tax");
    return top(`Tax for ${y}`, { back: 1 }) + `<div class="big2">${f0(t.due)}</div><p>on ${f0(t.inc)} of income. An estimate for planning, not a filing.</p>${t.rate ? `<section><div class="ask"><h2>Each extra ฿10,000 deducted saves ${f0(t.rate * 100)}</h2><p class="s">Your top rate is ${t.rate}%. This holds for the next ${f0(t.left)}.</p></div></section>` : ""}` + sect("Deductions", t.d.filter((d) => d[1]).map((d) => item({ name: d[0], val: f0(d[1]) })).join("") + item({ name: "<b>Taxed amount</b>", val: f0(t.net) }), `<button class="txt" ${i.id ? `data-form="${i.id}"` : 'data-new="tax"'}>Change</button>`) + (t.br.length ? sect("By rate", t.br.map((b) => item({ name: b[2] + "%", sub: b[1] === Infinity ? "Over " + f0(b[0]) : f0(b[0]) + " to " + f0(b[1]), val: f0(b[4]) })).join("")) : "") + '<p class="sm s after">Uses the published 2026 rules. Check the Thai ESG deduction before counting on it for later years.</p>';
  },
  money() {
    const flow = r2(tx.filter((t) => t.kind !== "transfer" && t.date.startsWith(thisYm())).reduce((a, t) => a + (t.kind === "in" ? t.amount : -t.amount), 0) + K("share").filter((s) => !s.closed).reduce((a, s) => a + (find(s.tx)?.date.startsWith(thisYm()) ? num(s.amount) : 0) - tx.filter((t) => t.kind === "in" && t.refund_of === s.tx && t.payee === s.person && t.date.startsWith(thisYm())).reduce((x, t) => x + t.amount, 0), 0)), own = K("account"), ac = own.filter((a) => groupOf(a) !== "lock"), debts = K("debt"), assets = K("asset"), y = String(today().getFullYear()), add = (l) => r2(l.reduce((a, x) => a + x.balance, 0));
    const inv = own.filter((a) => a.acctKind === "investment"), owe = Object.entries(owedBy()), owed = r2(owe.reduce((a, [, l]) => a + l.reduce((x, s) => x + num(s.amount) - s.got, 0), 0)), left = r2(plans.reduce((a, p) => a + p.left, 0)), pol = K("bill").filter((b) => b.group === "Insurance"), debt = r2(-add(debts) - add(K("card")));
    const all = [...ac].sort((a, b) => b.balance - a.balance), sum = add(all), plus = r2(all.reduce((a, x) => a + Math.max(0, x.balance), 0)), pct = (a) => a.balance <= 0 || !plus ? "0%" : a.balance / plus < .01 ? "<1%" : Math.round(a.balance / plus * 100) + "%";
    const face = (a) => `<button class="face ${a.acctKind}" data-acc="${a.id}" style="--f:${tint(a)}"><span class="row"><span class="nm">${esc(a.name)}</span><span class="pc">${pct(a).replace("<", "&lt;")}</span></span><span class="row mk">${a.acctKind === "cash" ? "" : `<i class="bk">${pic({ wallet: "wallet", investment: "trending-up" }[a.acctKind] || "landmark")}</i>`}<span class="no">${tail(a)}</span></span>${a.acctKind === "cash" ? '<i class="seal" aria-hidden="true">฿</i>' : ""}<b>${a.balance < 0 ? "−" : ""}${fx(Math.abs(a.balance))}</b></button>`;
    const cardRow = (c) => { const b = cardBill(c), s = cardSpend(c, y), g = [[c.target, c.targetName], [c.target2, c.target2Name]].filter((t) => num(t[0]) > s).sort((x, z) => x[0] - z[0])[0]; return `<button class="li col pc" data-go="card:${c.id}">${accDisc(c)}<span class="row"><span>${esc(c.name)}</span><span class="val ${b.owed ? "bad" : ""}">${b.owed ? "−" : ""}${fx(b.owed)}</span></span><small class="${b.short > 0 ? "warn" : ""}">${b.owed ? [b.due ? "Due " + nice(iso(b.due)) : "", b.short > 0 ? `send ${fx(b.short)} first` : b.own ? "the money is ready" : ""].filter(Boolean).join(", ").replace(/^./, (x) => x.toUpperCase()) : "Nothing to pay"}</small>${g ? meter(s, num(g[0])) + `<small>${fx(r2(num(g[0]) - s))} more for ${esc((g[1] || "its yearly perk").replace(/^[A-Z](?=[a-z])/, (x) => x.toLowerCase()))}</small>` : ""}</button>`; };
    return `<h1>You have ${f0(sum)}</h1><p class="s">${all.length === 1 ? "In 1 account" : `In ${all.length} accounts and wallets`}</p>` +
      (plus > 0 ? `<div class="split" role="img" aria-label="${all.filter((a) => a.balance > 0).map((a) => `${esc(a.name)} ${pct(a).replace("<", "&lt;")}`).join(", ")}">${all.filter((a) => a.balance > 0).map((a) => `<i style="flex:${a.balance};--f:${tint(a)}">${a.balance / plus >= .1 ? pct(a) : ""}</i>`).join("")}</div>` : "") + `<div class="faces">${all.map(face).join("")}<button class="face new" data-new="account">${ic("plus")}<span>Add account</span></button></div>` +
      `<div class="box net"><div class="cut"><span>You owe<b class="${debt > 0 ? "bad" : ""}">${debt > 0 ? "−" : ""}${f0(debt)}</b></span></div><div class="cut"><span>Net worth<b class="${worth() < 0 ? "bad" : "good"}">${worth() < 0 ? "−" : ""}${f0(Math.abs(worth()))}</b></span></div><p class="s">Everything you own and are owed, less what you owe. ${flow < 0 ? `<b class="bad">−${f0(-flow)}</b>` : `<b class="good">+${f0(flow)}</b>`} this month.</p></div>` +
      sect("Set aside", item({ attrs: 'data-go="pockets"', lead: disc("piggy-bank", "sage"), name: "Pockets", sub: pockets.length ? pockets.map((p) => esc(p.name)).join(", ") : "Divide one account by purpose", val: pockets.length ? fx(r2(pockets.reduce((a, p) => a + p.balance, 0))) : "Set up", look: pockets.length ? "" : "s", more: 1 })) +
      sect("Cards", K("card").map(cardRow).join("") + (left ? item({ attrs: 'data-go="plans"', lead: disc("layers", "ink"), name: "Installments", sub: "Still to pay", val: "−" + fx(left), look: "bad", more: 1 }) : "") + item({ attrs: 'data-go="upload"', lead: disc("file-up", "ivory"), name: "Upload a statement", sub: "Add missing payments and check the rest", more: 1 }), '<button class="txt" data-new="card">Add card</button>') + P.which() +
      sect("Invested and insured", item({ attrs: 'data-go="invest"', lead: disc("trending-up", "plum"), name: "Investments", sub: inv.map((a) => esc(a.name)).join(", ") || "Funds, shares and dividends", val: inv.length ? fx(add(inv)) : "Set up", look: inv.length ? "" : "s", more: 1 }) + item({ attrs: 'data-go="insure"', lead: disc("umbrella", "ink"), name: "Insurance", sub: pol.length ? `${pol.length} ${pol.length === 1 ? "policy" : "policies"}` : "Premiums and cover", val: pol.length ? `${fx(r2(pol.reduce((a, b) => a + num(b.amount) * (b.every === "month" ? 12 : 1), 0)))} a year` : "Set up", look: pol.length ? "" : "s", more: 1 })) +
      sect("Owed and owned", item({ attrs: 'data-go="owed"', lead: disc("users", "sage"), name: "Owed to you", sub: owe.map(([n]) => esc(n)).join(", ") || "From bills you split", val: (owed ? "+" : "") + fx(owed), look: owed ? "good" : "", more: 1 }) + assets.map((i) => item({ attrs: `data-form="${i.id}"`, lead: disc(acatOf(i)?.icon || "package", "ink"), name: esc(i.name), sub: esc(acatOf(i)?.name || "You own"), val: fx(i.value), more: 1 })).join("") + debts.map((i) => item({ attrs: `data-form="${i.id}"`, lead: disc("hand-coins", "ink"), name: esc(i.name), sub: "You owe", val: "−" + fx(i.value), look: "bad", more: 1 })).join("")) +
      sect("Add", item({ attrs: 'data-new="account"', lead: disc("landmark", "ivory"), name: "Account, wallet or cash", more: 1 }) + item({ attrs: 'data-new="asset"', lead: disc("package", "ivory"), name: "Something you own", sub: "A condo, a car or gold", more: 1 }) + item({ attrs: 'data-new="debt"', lead: disc("hand-coins", "ivory"), name: "Money you owe", more: 1 }));
  },
  // What you own by group, from quickest to slowest to use.
  assets() {
    const l = holds(), up = (x) => Math.max(0, x.balance), sum = (g) => r2(l.filter((x) => groupOf(x) === g).reduce((a, x) => a + up(x), 0)), gs = Object.keys(GROUPS).map((g) => [g, sum(g)]), all = r2(gs.reduce((a, x) => a + x[1], 0)), owed = r2(owedAll()), debt = r2(all + owed - worth()), left = unsorted().length;
    if (!l.length && !debt && !owed) return top("What you own") + empty("Nothing here yet", "Add your accounts, investments and things you own, and see your net worth.", btn("Add something you own", 'data-new="asset"', "black"));
    const pct = (n) => n <= 0 || !all ? "0%" : n / all < .01 ? "&lt;1%" : Math.round(n / all * 100) + "%";
    return `<p class="s">Net worth</p><div class="big2 ${worth() < 0 ? "bad" : ""}">${worth() < 0 ? "−" : ""}${f0(Math.abs(worth()))}</div><p class="s">You own ${f0(all)}${owed ? `, are owed ${f0(owed)}` : ""} and owe ${f0(debt)}.</p>` +
      (all > 0 ? `<div class="mix" role="img" aria-label="${gs.filter((x) => x[1] > 0).map(([g, n]) => `${GROUPS[g][0]} ${pct(n)}`).join(", ")}">${gs.filter((x) => x[1] > 0).map(([g, n]) => `<i class="g-${g}" style="flex:${n}"></i>`).join("")}</div>` : "") +
      (left ? `<section><div class="ask"><h2>${left === 1 ? "1 thing has no category yet" : `${left} things have no category yet`}</h2><p class="s">Choose once, and each one goes into the right group.</p><div class="chips">${chip("Choose categories", "data-asort", true)}</div></div></section>` : "") +
      sect("What you own", gs.map(([g, n]) => item({ attrs: `data-go="agroup:${g}"`, lead: disc(GROUPS[g][1], "ink"), name: `<span class="gk g-${g}">${GROUPS[g][0]}</span>`, sub: n > 0 ? `${pct(n)}, ${GROUPS[g][2]}` : "Nothing yet", val: f0(n), look: n > 0 ? "" : "s", more: 1 })).join(""), `<b class="tot">${f0(all)}</b>`) +
      sect(owed ? "Money owed" : "What you owe", item({ attrs: 'data-go="aowe"', lead: disc("hand-coins", "ink"), name: "Cards and loans", val: (debt > 0 ? "−" : "") + f0(debt), look: debt > 0 ? "bad" : "", more: 1 }) + (owed ? item({ attrs: 'data-go="owed"', lead: disc("users", "ink"), name: "Owed to you", sub: "Counted in your net worth", val: "+" + f0(owed), look: "good", more: 1 }) : "")) + `<button class="txt wide" data-go="types">See Personal, Nominal and Real</button>`;
  },
  agroup(g) {
    const l = holds().filter((x) => groupOf(x) === g), v = r2(l.reduce((a, x) => a + Math.max(0, x.balance), 0)), h = l.filter((x) => x.acctKind === "investment" && hasCost(x)), put = r2(h.reduce((a, x) => a + putIn(x), 0)), gain = r2(h.reduce((a, x) => a + x.balance, 0) - put), sg = (n) => (n < 0 ? "−" : "") + fx(Math.abs(n));
    const add = g === "cash" ? 'data-new="account"' : ["inv", "lock"].includes(g) ? 'data-newinv' : 'data-new="asset"', word = { cash: "Add an account", inv: "Add an investment", lock: "Add locked savings", prop: "Add a property", use: "Add something you use" }[g], why = { cash: "Money you can use today.", inv: "You could sell these in a few days.", lock: "Kept until the rules of each one let you take it out.", prop: "Selling usually takes months.", use: "Often worth less than you paid." }[g];
    if (!l.length) return top(GROUPS[g][0], { back: 1 }) + empty("Nothing here yet", why, btn(word, add, "black"));
    const rows = (x) => { const inv = x.acctKind === "investment", c = inv && hasCost(x), d = c ? r2(x.balance - putIn(x)) : 0; return item({ attrs: inv ? `data-inv="${x.id}"` : x.kind === "asset" ? `data-form="${x.id}"` : `data-acc="${x.id}"`, lead: x.kind === "asset" || inv ? disc(acatOf(x)?.icon || "circle-help", "ink") : accDisc(x), name: esc(x.name), sub: c ? `${d < 0 ? "−" : "+"}${fx(Math.abs(d))}${putIn(x) > 0 ? `, ${d < 0 ? "−" : ""}${(Math.abs(d) / putIn(x) * 100).toFixed(1)}%` : ""}` : g === "cash" ? tail(x) : `Value from ${ago(x.since)}`, bad: c ? d < 0 ? true : "good" : "", val: sg(x.balance), look: x.balance < 0 ? "bad" : "", more: 1 }); };
    return top(GROUPS[g][0], { back: 1, side: `<button class="rd" ${add} aria-label="${word}">${ic("plus")}</button>` }) + `<div class="big2">${f0(v)}</div><p class="s">${gain ? `<b class="${gain < 0 ? "bad" : "good"}">${gain < 0 ? "−" : "+"}${fx(Math.abs(gain))}</b> on ${fx(put)} you put in` : why}</p>` +
      [...acats(g).map((c) => [c.name, l.filter((x) => acatId(x) === c.id)]), ["Not sorted yet", l.filter((x) => !acatId(x))]].filter((x) => x[1].length).map(([n, k]) => sect(esc(n), k.sort((a, b) => b.balance - a.balance).map(rows).join(""), `<b class="tot">${sg(r2(k.reduce((a, x) => a + x.balance, 0)))}</b>`)).join("") +
      (["inv", "lock"].includes(g) ? `<button class="txt wide" data-go="invest">See gains and dividends</button>` : "");
  },
  aowe() {
    const sg = (n) => (n < 0 ? "−" : "") + fx(Math.abs(n)), part = (t, l, row) => l.length ? sect(t, l.map(row).join(""), `<b class="tot ${l.some((x) => x.balance < 0) ? "bad" : ""}">${sg(r2(l.reduce((a, x) => a + x.balance, 0)))}</b>`) : "", cards = K("card"), debts = K("debt"), low = holds().filter((x) => x.balance < 0), all = r2([...cards, ...debts, ...low].reduce((a, x) => a + x.balance, 0));
    return top("What you owe", { back: 1, side: `<button class="rd" data-new="debt" aria-label="Add money you owe">${ic("plus")}</button>` }) + `<div class="big2 ${all < 0 ? "bad" : ""}">${all < 0 ? "−" : ""}${f0(Math.abs(all))}</div>` + (part("Credit cards", cards, (c) => item({ attrs: `data-go="card:${c.id}"`, lead: accDisc(c), name: esc(c.name), val: sg(c.balance), look: c.balance < 0 ? "bad" : "", more: 1 })) + part("Loans", debts, (i) => item({ attrs: `data-form="${i.id}"`, lead: disc("hand-coins", "ink"), name: esc(i.name), val: sg(i.balance), look: "bad", more: 1 })) + part("Accounts below zero", low, (a) => item({ attrs: a.kind === "account" ? `data-acc="${a.id}"` : `data-form="${a.id}"`, lead: accDisc(a), name: esc(a.name), val: sg(a.balance), look: "bad", more: 1 })) || empty("You owe nothing", "Add a loan here. Card bills show up by themselves."));
  },
  acats() {
    const n = (id) => holds().filter((x) => acatId(x) === id).length;
    return top("Asset categories", { back: 1 }) + `<p class="s">Bank accounts, wallets and cash sort themselves.</p>` + ["inv", "lock", "prop", "use"].map((g) => sect(GROUPS[g][0], acats(g).map((c) => item({ attrs: `data-acatf="${esc(c.id)}"`, lead: disc(c.icon, "ink"), name: esc(c.name), val: n(c.id) || "", look: "s", more: 1 })).join(""), `<button class="txt" data-newacat="${g}">Add</button>`)).join("");
  },
  // The three account types of bookkeeping: Personal (banks and people), Nominal (money in and out), Real (things with a value).
  types() {
    const add = (l) => r2(l.reduce((a, x) => a + x.balance, 0)), sg = (n) => (n < 0 ? "−" : "") + fx(Math.abs(n)), s0 = (n) => (n < 0 ? "−" : "") + f0(Math.abs(n)), red = (n) => n < 0 ? "bad" : "", ac = K("account"), by = (...k) => ac.filter((a) => k.includes(a.acctKind)).sort((a, b) => b.balance - a.balance);
    const banks = ac.filter((a) => !["cash", "investment"].includes(a.acctKind)).sort((a, b) => b.balance - a.balance), cash = by("cash"), inv = by("investment"), owe = Object.entries(owedBy()).map(([n, l]) => [n, r2(l.reduce((a, s) => a + num(s.amount) - s.got, 0))]), cards = K("card"), debts = K("debt"), things = K("asset");
    const all = st.atp === "year", per = all ? thisYm().slice(0, 4) : thisYm(), got = {}; for (const t of tx) if (t.kind === "in" && !t.refund_of && t.date.startsWith(per)) { const k = mainOf(t.category_id)?.name || "Not sorted"; (got[k] ??= { n: 0, id: mainOf(t.category_id)?.id }).n += t.amount; }
    const ins = Object.entries(got).sort((a, b) => b[1].n - a[1].n), outs = Object.entries(spentIn(per)).filter((x) => x[1]).sort((a, b) => b[1] - a[1]), inn = r2(ins.reduce((a, x) => a + x[1].n, 0)), out = r2(outs.reduce((a, x) => a + x[1], 0));
    const T = { personal: r2(add([...banks, ...cards, ...debts]) + owedAll()), nominal: r2(inn - out), real: add([...cash, ...inv, ...things]) }, on = st.at || "personal", owed = r2(-[...ac, ...cards, ...debts].reduce((a, x) => a + Math.min(0, x.balance), 0));
    const grp = (t, n, rows, side = "") => rows ? sect(t, rows, `<b class="tot ${red(n)}">${sg(n)}</b>`) + side : "", acc = (l) => l.map((a) => item({ attrs: `data-acc="${a.id}"`, lead: accDisc(a), name: esc(a.name), sub: tail(a), val: sg(a.balance), look: red(a.balance), more: 1 })).join("");
    const own = (l, icon) => l.map((i) => item({ attrs: `data-form="${i.id}"`, lead: disc(icon, "ink"), name: esc(i.name), val: sg(i.balance), look: red(i.balance), more: 1 })).join("");
    const V = {
      personal: () => `<p class="s why">Your money at banks and wallets, people who owe you, and what you owe.</p>` + grp("Banks and wallets", add(banks), acc(banks)) + grp("People who owe you", r2(owedAll()), owe.map(([n, v]) => item({ attrs: 'data-go="owed"', lead: disc("users", "sage"), name: esc(n), val: "+" + fx(v), look: "good", more: 1 })).join("")) + grp("Credit cards", add(cards), cards.map((c) => item({ attrs: `data-go="card:${c.id}"`, lead: accDisc(c), name: esc(c.name), sub: last4(c.mask) ? "•••• " + esc(last4(c.mask)) : "", val: sg(c.balance), look: red(c.balance), more: 1 })).join("")) + grp("Loans", add(debts), own(debts, "hand-coins")) + `<button class="txt wide" data-new="debt">Add money you owe</button>`,
      nominal: () => `<p class="s why">Money you received and spent. It explains why your net worth moved, and is not part of it.</p>` + segs([["month", "This month"], ["year", "This year"]], all ? "year" : "month", "atp") + grp("Received", inn, ins.map(([k, v]) => item({ lead: catDisc(v.id), name: esc(k), val: "+" + fx(r2(v.n)), look: "good" })).join("") || '<p class="s">Nothing received yet.</p>') + grp("Spent", -out, outs.map(([k, v]) => item({ lead: catDisc(cats.find((c) => c.name === k && c.type === "spending" && !c.parent_id)?.id), name: esc(k), sub: v > 0 && out > 0 ? (v / out < .01 ? "&lt;1" : Math.round(v / out * 100)) + "%" : "", val: sg(r2(-v)), look: red(-v) })).join("") || '<p class="s">Nothing spent yet.</p>') + `<button class="txt wide" data-go="insights">Open the spending report</button>`,
      real: () => `<p class="s why">Things with a value of their own: cash, investments and what you own.</p>` + grp("Cash", add(cash), acc(cash)) + grp("Investments", add(inv), acc(inv)) + grp("Things you own", add(things), own(things, "package")) + `<button class="txt wide" data-new="asset">Add a condo, a car or gold</button>`,
    };
    return top("By account type", { back: 1 }) + `<p class="s">Net worth</p><div class="big2 ${red(worth())}">${s0(worth())}</div><p class="s">You own ${f0(r2(worth() + owed))} and owe ${f0(owed)}.</p><div class="types" role="group" aria-label="Account type">${[["personal", "users", "Personal"], ["nominal", "arrow-left-right", "Nominal"], ["real", "package", "Real"]].map(([k, i, t]) => `<button data-at="${k}" aria-pressed="${k === on}">${pic(i)}<span>${t}</span><b class="${k === "nominal" ? (T[k] < 0 ? "bad" : "good") : red(T[k])}">${k === "nominal" && T[k] > 0 ? "+" : ""}${s0(T[k])}</b></button>`).join("")}</div>` + V[on]();
  },
  which() {
    const cs = K("card"), y = String(today().getFullYear()), ym = thisYm(); if (cs.length < 1) return "";
    const opts = [...new Set([...cs.flatMap((c) => (c.promos || []).map((p) => p.category_id)), ...often("spending").slice(0, 3)])].filter((id) => catOf(id)).slice(0, 5), use = st.use && catOf(st.use) ? st.use : opts[0];
    const best = cs.map((c) => { const pr = (c.promos || []).filter((p) => p.category_id === use || p.category_id === catOf(use)?.parent_id).map((p) => ({ p, ...promoGot(c, p, ym) })).filter((x) => x.room >= 1).sort((a, b) => num(b.p.rate) - num(a.p.rate))[0], l = num(c.target) - cardSpend(c, y); return { c, pr, l }; }).sort((a, b) => num(b.pr?.p.rate) - num(a.pr?.p.rate) || (a.l > 0 ? a.l : 1e12) - (b.l > 0 ? b.l : 1e12))[0];
    return sect("Which card should I use?", `<div class="chips">${opts.map((id) => catChip(id, `data-use="${id}"`, id === use)).join("")}</div><div class="answer"><b>${esc(best.c.name)}</b><p class="s">${best.pr ? `${num(best.pr.p.rate)}% back, with room for about ${f0(best.pr.room)} more this month.` : best.l > 0 ? `No cashback here, but it is ${f0(best.l)} from ${esc((best.c.targetName || "its yearly target").replace(/^[A-Z](?=[a-z])/, (x) => x.toLowerCase()))}.` : "No card has cashback left for this."}</p></div>`);
  },
  card(id) {
    const c = find(id); if (!c) return P.money(); const y = String(today().getFullYear()), s = cardSpend(c, y), b = cardBill(c), ym = thisYm(), ps = c.promos || [], got = r2(ps.reduce((a, p) => a + promoGot(c, p, ym).got, 0));
    const step = (n, t, done, act) => `<div class="li"><span class="tick ${done ? "" : "no"}">${done ? ic("check") : n}</span><span class="grow">${t}</span>${done ? "" : act}</div>`, main = spenders().find((a) => a.id !== b.own?.id);
    return top(esc(c.name), { back: 1, side: `<button class="txt" data-form="${c.id}">Change</button>` }) + `<div class="plastic" style="--f:${tint(c)}"><span class="row"><span>${esc(c.bank || "Card")}</span><i class="chipm"></i></span><b>${b.owed ? fx(b.owed) : "Nothing to pay"}</b><span class="row"><span>${b.owed ? "To pay" + (b.due ? " by " + nice(iso(b.due)) : "") : c.due ? `Bill due on day ${num(c.due)}` : ""}</span><span class="no">${last4(c.mask) ? "•••• " + esc(last4(c.mask)) : ""}</span></span></div><div class="acts">${btn(`${pic("file-up")}Upload statement`, `data-up="${c.id}"`)}${btn(`${pic("list")}Payments`, `data-recs="${c.id}"`)}</div>` +
      (b.owed ? sect("Pay this bill", `${b.own ? step(1, `${b.short > 0 ? `Send ${fx(b.short)} to ${esc(b.own.name)}` : `Money is in ${esc(b.own.name)}`}`, !(b.short > 0), main ? `<button class="chip black" data-pre="${main.id}|${b.own.id}|${b.short}">I sent it</button>` : "") + step(2, "Pay the card in the bank app", false, b.short > 0 ? "" : `<button class="chip black" data-pre="${b.own.id}|${c.id}|${b.owed}">I paid it</button>`) : b.from ? step(1, "Pay the card in the bank app", false, `<button class="chip black" data-pre="${b.from.id}|${c.id}|${b.owed}">I paid it</button>`) : ""}`) : "") +
      sect(`Yearly perks`, `<p class="s">Spent in ${y}</p><div class="mid">${fx(s)}</div>` + ([[c.target, c.targetName], [c.target2, c.target2Name]].filter((t) => num(t[0])).map(([t, n]) => `<div class="li col"><span class="row"><span>${esc(n || "Yearly target")}</span><span class="val ${s >= num(t) ? "good" : ""}">${s >= num(t) ? "Reached" : fx(r2(num(t) - s)) + " more"}</span></span>${meter(s, num(t))}<small>${fx(num(t))} by 31 December</small></div>`).join("") || '<p class="s">Add a yearly target to follow a perk, such as a lounge visit.</p>')) +
      sect("Cashback this month", (ps.length ? `<p class="s">Earned so far</p><div class="mid good">${fx(got)}</div>` : '<p class="s">Add a promotion to follow what it pays back and when it is full.</p>') + ps.map((p, n) => { const g = promoGot(c, p, ym); return `<button class="li col pc" data-promo="${c.id}|${n}">${catDisc(p.category_id)}<span class="row"><span>${esc(p.name)}, ${num(p.rate)}%</span><span class="val">${fx(g.got)} of ${fx(num(p.cap))}</span></span>${meter(g.got, num(p.cap))}<small>${g.room < 1 ? "Full until next month" : `Room for about ${f0(g.room)} more`}</small></button>`; }).join(""), `<button class="txt" data-promo="${c.id}|">Add</button>`) + (plans.some((p) => p.t.account_id === c.id && p.left) ? sect("Installments", plans.filter((p) => p.t.account_id === c.id && p.left).map(planRow).join("") + (b.later ? `<p class="s">${fx(b.later)} of this comes due after the next bill.</p>` : "")) : "") + (c.note ? `<p class="s after">${esc(c.note)}</p>` : "");
  },
  pockets() {
    const homes = K("account").filter((a) => pockets.some((p) => p.account_id === a.id)), all = r2(pockets.reduce((a, p) => a + p.balance, 0)), left = splitLeft();
    if (!pockets.length) return top("Pockets", { back: 1 }) + empty("One account, divided your way", "Keep all your money in one bank account. Pockets mark which part is for the condo fee, insurance or a trip, so you never spend it by mistake.", K("account").length ? btn("Add a pocket", 'data-new="pocket"', "black") : btn("Add an account first", 'data-new="account"', "black"));
    return top("Pockets", { back: 1, side: `<button class="rd" data-new="pocket" aria-label="Add a pocket">${ic("plus")}</button>` }) + homes.map((a) => divided(a)).join("") +
      `<div class="acts">${btn(left ? `Fill ${fx(left)}` : "Filled this month", "data-fill", left ? "black" : "glass", left ? "" : "disabled")}${btn("Move money", "data-mvpk")}</div>` +
      `<section><div class="row head"><h2>${pockets.length} ${pockets.length === 1 ? "pocket" : "pockets"}</h2><b class="tot">${fx(all)}</b></div><div class="tiles">${pockets.map((p) => `<button class="tile" data-pk="${p.id}">${pkDisc(p)}<span class="nm">${esc(p.name)}</span><b class="${p.balance < 0 ? "bad" : ""}">${fx(p.balance)}</b>${num(p.target) ? meter(p.balance, num(p.target)) + `<small>of ${f0(num(p.target))}</small>` : ""}<small>${share(p) ? f0(share(p)) + " a month" : "Fill when you like"}</small>${p.due ? `<small>by ${nice(p.due)}</small>` : ""}</button>`).join("")}</div></section>`;
  },
  invest() {
    const l = K("account").filter((a) => a.acctKind === "investment"), y = String(today().getFullYear()), v = r2(l.reduce((a, x) => a + x.balance, 0)), c = r2(l.reduce((a, x) => a + (hasCost(x) ? putIn(x) : x.balance), 0)), g = r2(v - c), ds = divs(), dy = r2(ds.filter((d) => d.t.date.startsWith(y)).reduce((a, d) => a + d.t.amount, 0));
    if (!l.length) return top("Investments", { back: 1 }) + empty("No investments yet", "Add a fund, shares or gold you follow. The app shows what you put in, what it is worth and the dividends it paid.", btn("Add an investment", "data-newinv", "black"));
    return top("Investments", { back: 1, side: `<button class="rd" data-newinv aria-label="Add an investment">${ic("plus")}</button>` }) + `<div class="big2">${fx(v)}</div><p>${g ? `<b class="${g < 0 ? "bad" : "good"}">${g < 0 ? "−" : "+"}${fx(Math.abs(g))}</b> on ${fx(c)} you put in` : "Add what you put in to see the gain"}</p>` +
      sect("What you hold", l.map((a) => { const h = hasCost(a), d = r2(a.balance - putIn(a)); return item({ attrs: `data-inv="${a.id}"`, lead: accDisc(a), name: esc(a.name), sub: h ? `${d < 0 ? "−" : "+"}${fx(Math.abs(d))}${putIn(a) > 0 ? `, ${(d / putIn(a) * 100).toFixed(1)}%` : ""}` : `Value from ${ago(a.since)}`, bad: h ? d < 0 ? true : "good" : "", val: fx(a.balance), more: 1 }); }).join("")) +
      sect("Dividends in " + y, `<div class="mid ${dy ? "good" : ""}">${dy ? "+" : ""}${fx(dy)}</div>` + ds.slice(0, 8).map((d) => item({ attrs: `data-tx="${d.t.id}"`, lead: disc("coins", "green"), name: esc(d.t.name), sub: nice(d.t.date), val: "+" + fx(d.t.amount), look: "good" })).join("") || "", '<button class="txt" data-div="">Add dividend</button>');
  },
  insure() {
    const l = K("bill").filter((b) => b.group === "Insurance").sort((a, b) => nextPrem(a) < nextPrem(b) ? -1 : 1), yr = (b) => num(b.amount) * (b.every === "month" ? 12 : 1), sumOf = (f) => r2(l.filter(f).reduce((a, b) => a + yr(b), 0)), life = sumOf((b) => b.type === "Life"), health = sumOf((b) => ["Health", "Critical illness"].includes(b.type)), t = one("tax"), cover = r2(l.filter((b) => b.type === "Life").reduce((a, b) => a + num(b.cover), 0));
    if (!l.length) return top("Insurance", { back: 1 }) + empty("No insurance yet", "Add each policy once. Its premium then shows in your bills, your payday plan and your 12 months.", btn("Add insurance", 'data-new="policy"', "black"));
    return top("Insurance", { back: 1, side: `<button class="rd" data-new="policy" aria-label="Add insurance">${ic("plus")}</button>` }) + `<div class="big2">${fx(sumOf(() => true))}</div><p>in premiums a year${cover ? `, with life cover of ${f0(cover)}` : ""}</p>` +
      sect("Your policies", l.map((b) => { const n = nextPrem(b), p = pocketOf(b.pocket_id), end = b.ends && daysTo(b.ends), warn = b.ends && end < 45; return item({ attrs: `data-form="${b.id}"`, lead: polDisc(b), name: esc(b.name), bad: warn ? "warn" : "", sub: warn ? end < 0 ? "Cover ended " + nice(b.ends) : "Cover ends " + nice(b.ends) : `Next ${nice(n)}${p ? p.balance >= num(b.amount) ? ", the money is ready" : `, ${fx(p.balance)} set aside` : ""}`, val: fx(num(b.amount)), more: 1 }); }).join("")) +
      (life !== num(t.life) || health !== num(t.health) ? `<section><div class="ask"><h2>Use these in your tax estimate?</h2><p class="s">Life ${fx(life)} and health ${fx(health)} a year. The estimate now has ${fx(num(t.life))} and ${fx(num(t.health))}.</p><div class="chips">${chip("Use them", `data-instax="${life}|${health}"`, true)}</div></div></section>` : "");
  },
  upload() {
    const l = [...K("card"), ...K("account").filter((a) => ["bank", "wallet"].includes(a.acctKind))], a = find(U.acc) || l[0]; if (!a) return top("Upload", { back: 1 }) + empty("Add a card or account first", "Then you can upload its statement here.", btn("Add a card", 'data-new="card"', "black")); U.acc = a.id;
    if (!U.res) return top("Upload a statement", { back: 1 }) + `<label class="fl">Which card or account?<select data-u="acc">${l.map((x) => `<option value="${x.id}" ${x.id === a.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label><label class="drop">${pic("file-up")}<b>${U.busy ? "Reading…" : "Choose the file"}</b><small>PDF, Excel or CSV from your bank</small><input type="file" data-u="file" accept=".pdf,.csv,.txt,.xlsx,application/pdf,text/csv" ${U.busy ? "disabled" : ""}></label><p class="s">The file is read on this device and never saved. You choose what to add before anything is recorded.</p>` +
      sect("Other ways", item({ attrs: "data-paste", lead: disc("list", "ivory"), name: "Paste the rows", sub: "Copied from a statement or a web page", more: 1 }) + `<label class="li">${disc("scan-line", "ivory")}<span class="grow">Read a payment slip<small>One picture from your photos</small></span>${ic("next")}<input type="file" data-u="slip" accept="image/*" class="vh"></label>` + (window.DEMO ? item({ attrs: "data-demost", lead: disc("file-text", "ivory"), name: "Try a made-up statement", sub: `For ${esc(a.name)}`, more: 1 }) : ""));
    const R = U.res, card = a.kind === "card", add = R.rows.map((r, i) => ({ ...r, i })).filter((r) => !r.here), on = add.filter((r) => !U.off.has(r.i)), have = R.rows.length - add.length, tot = (x) => r2(x.reduce((s, r) => s + (r.out ? r.amount : -r.amount), 0)), from = find(U.from);
    const row = (r) => `<div class="li up"><button class="ck" role="checkbox" aria-checked="${!U.off.has(r.i)}" aria-label="Add ${esc(r.name)}" data-uon="${r.i}">${U.off.has(r.i) ? "" : ic("check")}</button><span class="grow"><b>${esc(r.name || "No name")}</b><small>${nice(r.date)}, ${r.pay ? `<button class="in" data-ufrom>from ${esc(from?.name || "an account to choose")}</button>` : r.refund_of ? "refund" : `<button class="in ${r.category_id ? "" : "warn"}" data-ucat="${r.i}">${r.category_id ? esc(catShort(r.category_id)) : "Choose a category"}</button>`}</small></span><span class="val ${r.pay ? "" : r.out ? "bad" : "good"}">${r.out ? "−" : "+"}${fx(r.amount)}</span></div>`;
    return top(esc(a.name), { back: 1, side: '<button class="txt" data-uagain>Other file</button>' }) + `<div class="big2">${add.length ? add.length + " new" : "Nothing new"}</div><p>${R.rows.length === 1 ? `1 payment on ${nice(R.first)}` : `${R.rows.length} payments from ${nice(R.first)} to ${nice(R.last)}`}. ${have ? `${have} ${have === 1 ? "was" : "were"} already recorded.` : "None were recorded yet."}</p>` +
      (add.length ? sect("Add these", add.map(row).join("")) : "") +
      (R.gone.length ? sect("In the app, but not on the statement", R.gone.map((id) => item(txo(find(id)))).join(""), "", "Check these. The amount may differ, or the shop never charged you.") : "") +
      (U.total != null && card ? sect("The total", item({ name: "The statement says", val: fx(U.total) }) + item({ name: "The app has now", val: fx(cardBill(a).owed) })) : "") +
      (have ? `<section><button class="txt" data-uhave>${U.have ? "Hide" : "Show"} the ${have} already recorded</button>${U.have ? box(R.rows.filter((r) => r.here).map((r) => item({ attrs: `data-tx="${r.here}"`, lead: `<span class="tick">${ic("check")}</span>`, name: esc(r.name), sub: nice(r.date) + (r.part ? ", an installment" : ""), val: (r.out ? "−" : "+") + fx(r.amount), look: "s" })).join("")) : ""}</section>` : "") +
      (add.length ? `<div class="stick">${btn(U.busy ? "Adding…" : on.length ? `Add ${on.length} ${on.length === 1 ? "payment" : "payments"}, ${fx(Math.abs(tot(on.filter((r) => !r.pay))))}` : "Nothing chosen", "data-usave", "black wide", on.length && !U.busy ? "" : "disabled")}</div>` : btn("Done", "data-back", "black wide more"));
  },
  owed() {
    const o = Object.entries(owedBy());
    return top("Owed to you", { back: 1 }) + (o.length ? o.map(([p, l]) => { const t = r2(l.reduce((a, s) => a + num(s.amount) - s.got, 0)); return sect(esc(p), `${l.map((s) => { const t = find(s.tx); return item({ attrs: `data-tx="${s.tx}"`, lead: catDisc(t.category_id), name: esc(t.name || "No name"), sub: nice(t.date) + (s.got ? `, ${fx(s.got)} paid back` : ""), val: fx(r2(num(s.amount) - s.got)) }); }).join("")}<div class="acts one">${btn("Paid me back", `data-payback="${esc(p)}"`, "black")}</div><button class="txt wide" data-forget="${esc(p)}">Write it off</button>`, `<b class="tot">${fx(t)}</b>`); }).join("") : empty("Nobody owes you", "Open a payment and choose Split. Only your share then counts as spending."));
  },
  settings() {
    const s = one("salary"), pf = one("prefs");
    return top("Settings", { back: 1 }) + `<section><h2>Look</h2>${looks(pf)}</section>` + sect("Language", segs([["en", "English"], ["th", "ไทย"]], pf.lang || "en", "lang")) + sect("Reminders and planning", item({ attrs: 'data-go="remind"', lead: disc("bell", "gold"), name: "Email reminders", sub: "Before bills and card bills are due", val: remindDays() ? `${remindDays()} ${remindDays() === 1 ? "day" : "days"}` : "Off", more: 1 }) + item({ attrs: 'data-go="limits"', lead: disc("gauge", "green"), name: "Spending limits", val: K("limit").length, more: 1 }) + item({ attrs: 'data-go="tax"', lead: disc("file-text", "ink"), name: "Tax estimate", more: 1 })) + sect("Pay and safe to spend", item({ attrs: s.id ? `data-form="${s.id}"` : 'data-new="salary"', lead: disc("briefcase", "green"), name: "Salary and paydays", val: s.id ? f0(num(s.monthly)) : "Add", more: 1 }) + item({ attrs: pf.id ? `data-form="${pf.id}"` : 'data-new="prefs"', lead: disc("shield", "blue"), name: "The least to keep", val: f0(num(pf.min)), more: 1 }) + K("income").map((i) => item({ attrs: `data-form="${i.id}"`, lead: disc("coins", "green"), name: esc(i.name), sub: nice(i.date), val: f0(num(i.amount)), more: 1 })).join("") + item({ attrs: 'data-new="income"', lead: disc("coins", "green"), name: "Add a bonus or other one-off income", more: 1 })) +
      sect("Sorting your records", item({ attrs: 'data-go="categories"', lead: disc("folder", "ink"), name: "Categories", val: cats.length, more: 1 }) + item({ attrs: 'data-go="acats"', lead: disc("package", "ink"), name: "Asset categories", sub: "Investments, property and things", val: acats().filter((c) => c.group !== "cash").length, more: 1 }) + item({ attrs: "data-names", lead: disc("users", "sky"), name: "My names on transfers", sub: "Transfers to these names are your own", val: names.length, more: 1 })) +
      phoneBox() + sect("Bank emails and copies", item({ lead: disc("mail", "blue"), name: "Bank emails", sub: `Checked ${ago(about.checked)}` }) + item({ attrs: 'data-go="shortcut"', lead: disc("smartphone", "ink"), name: "iPhone Shortcut", sub: "Add payments from alerts or your screen", more: 1 }) + item({ attrs: 'id="export"', lead: disc("download", "sage"), name: "Save a copy now", sub: `Weekly copy in Google Drive: ${ago(about.backup)}`, more: 1 }) + item({ attrs: 'id="restore"', lead: disc("history", "plum"), name: "Go back to a saved copy", more: 1 }) + `<a class="li" id="sheet" href="${esc(about.sheet)}" target="_blank" rel="noopener">${disc("sheet", "green")}<span class="grow">Open the Google Sheet</span>${ic("next")}</a><input type="file" id="file" accept=".json,application/json" hidden>`);
  },
  categories() {
    const used = {}; for (const t of tx) if (t.category_id) used[t.category_id] = (used[t.category_id] || 0) + 1;
    const ms = cats.filter((c) => c.type === st.cats && !c.parent_id), n = (l) => { const x = l.reduce((a, c) => a + (used[c.id] || 0), 0); return x ? `${x} ${x === 1 ? "record" : "records"}` : ""; };
    return top("Categories", { back: 1 }) + segs([["spending", "Spending"], ["income", "Income"]], st.cats, "cats") + `<section><div class="row head"><span class="grow"><h2>${ms.length} groups</h2><small class="s">Tap a group to see what is inside.</small></span><button class="txt" data-addcat="${st.cats}">Add group</button></div>${ms.map((m) => { const kids = cats.filter((c) => c.parent_id === m.id), open = st.cat === m.id; return `<div class="box tree"><button class="li" data-group="${m.id}" aria-expanded="${open}">${catDisc(m.id)}<span class="grow"><b>${esc(m.name)}</b><small class="${open ? "" : "clip"}">${open ? n([m, ...kids]) || "No records yet" : kids.map((k) => esc(k.name)).join(", ") || "Nothing inside yet"}</small></span>${pic("chevron-down")}</button>${open ? `<div class="kids">${kids.map((c) => item({ attrs: `data-cat="${c.id}"`, lead: catDisc(c.id), name: esc(c.name), val: used[c.id] || "", look: "s", more: 1 })).join("")}</div><div class="acts">${btn("Add inside", `data-subcat="${m.id}" aria-label="Add under ${esc(m.name)}"`)}${btn("Change group", `data-cat="${m.id}"`)}</div>` : ""}</div>`; }).join("")}</section>`;
  },
  add() {
    const mv = A.dir === "transfer", inn = A.dir === "in", type = inn ? "income" : "spending", ids = [...new Set([...(A.cat ? [A.cat] : []), ...often(type), ...cats.filter((c) => c.type === type && !c.parent_id).map((c) => c.id)])], other = (id) => id !== A.cat && /^other/i.test(catOf(id)?.name || ""), first = often(type).slice(0, 7), row = A.cat && !first.includes(A.cat) ? ids : [...new Set([...first, ...ids])], grid = [...row.filter((id) => !other(id)), ...row.filter(other)].slice(0, 7), tos = usualTo();
    const acc = (k, l) => { const a = find(A[k]); return `<button class="${a ? "" : "todo"}" data-aacc="${k}" aria-label="${l}: ${esc(a?.name || "not chosen")}">${a ? accDisc(a) : disc("circle-help", "ivory")}<span class="grow">${esc(a?.name || "Choose")}</span>${pic("chevron-down")}</button>`; }, d = D(A.date), when = `<label class="pick1"><span class="ln1">${disc("calendar-range", "ivory")}<span class="grow">${d.getDate()}-${MON[d.getMonth()]}-${pad(d.getFullYear() % 100)}</span></span><input type="date" data-a="date" aria-label="Date" value="${A.date}" max="${iso(today())}"></label>`;
    return `<header class="sub"><button class="rd" data-back aria-label="Close">${ic("close")}</button>${segs([["out", "Spend"], ["in", "Receive"], ["transfer", "Transfer"]], A.dir, "dir")}<label class="rd" aria-label="Read a payment slip">${pic("scan-line")}<input type="file" data-u="slip" accept="image/*" class="vh"></label></header>
 <div class="amtbox"><div class="amt ${mv ? "" : inn ? "good" : "bad"}" id="amt" style="--n:${amtText().length + 1}" aria-live="polite">฿${amtText()}</div>${mv ? `<p class="s">Never counts as spending</p>` : ""}</div>
 ${mv ? `<div class="pick1 two">${acc("acc", "From")}${pic("arrow-right")}${acc("to", "To")}</div>${when}` : `<div class="duo"><div class="pick1">${acc("acc", inn ? "Into" : "From")}</div>${when}</div>`}
 ${mv ? `<div class="cats" style="--c:${Math.min(3, tos.length) || 1}"><div id="cats">${tos.map((a) => `<button data-ato="${a.id}" aria-pressed="${a.id === A.to}">${accDisc(a)}<span>${esc(a.name)}</span></button>`).join("")}</div><button data-aacc="to">${disc("circle-ellipsis", "ivory")}<span>All</span></button></div>` : `<div class="who1"><input data-a="name" placeholder="${inn ? "From whom (optional)" : "Shop or person (optional)"}" aria-label="Name" value="${esc(A.name)}"></div><div class="cats"><div id="cats">${grid.map((id) => `<button data-acat="${id}" aria-pressed="${id === A.cat}">${catDisc(id)}<span>${esc(catOf(id).name)}</span></button>`).join("")}</div><button data-apick>${disc("circle-ellipsis", "ivory")}<span>All</span></button></div>`}
 <div class="keys">${["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0"].map((k) => `<button data-key="${k}">${k}</button>`).join("")}<button data-key="x" aria-label="Delete">${ic("del")}</button></div>${btn(A.busy ? "Saving…" : "Save", "data-save", "black wide", !(num(A.amt) > 0) || (mv && !A.to) || A.busy ? "disabled" : "")}`;
  },
};
// Where money is usually moved to from this account, most often first, so a card bill is one tap.
const usualTo = () => { const n = (a) => tx.filter((t) => t.kind === "transfer" && t.to_account_id === a.id).reduce((x, t) => x + (t.account_id === A.acc ? 100 : 1), 0); return accts().filter((a) => a.id !== A.acc).map((a) => [a, n(a)]).sort((a, b) => b[1] - a[1]).slice(0, 7).map((x) => x[0]); };
const amtText = () => { const [a, b] = A.amt.split("."); return Number(a || 0).toLocaleString("en-US") + (b != null ? "." + b : ""); };
function openAdd(o = {}) { if (!accts().length) return form("account"); const last = tx.find((t) => t.kind === "out")?.account_id, acc = [last, spenders()[0]?.id, accts()[0].id].find((x) => accts().some((a) => a.id === x)); A = { dir: "out", amt: "", acc, to: "", cat: "", name: "", date: iso(today()), id: crypto.randomUUID(), ...o }; if (A.to === A.acc) A.to = ""; go("add"); }
async function saveAdd() {
  if (A.busy || !(num(A.amt) > 0)) return; A.busy = true; render(); const now = A.date === iso(today()), x = A;
  const ok = await saveKind("tx", "", { dir: x.dir, name: x.name, amount: num(x.amt), date: x.date, time: x.time || (now ? bkkTime(Date.now()) : "12:00"), account_id: x.acc, to_account_id: x.to, category_id: x.cat, note: x.note || "", alert: x.alert }, { newId: x.id }); x.busy = false; if (ok) { hush = Date.now() + 300; if (x.then) await x.then(x); A = null; back(); if (cur() === "home") render(); } else render();
}
function pickCat(type, title, done) {
  const g = $("#dlg"); dialog(`<h2>${title}</h2><div class="catpick">${cats.filter((c) => c.type === type && !c.parent_id).map((m) => `<div class="pgroup"><h3>${catDisc(m.id)}${esc(m.name)}</h3><div class="chips">${[...cats.filter((c) => c.parent_id === m.id), m].map((c) => catChip(c.id, `type="button" data-c="${c.id}"`, null, c === m ? "Just " + esc(m.name) : esc(c.name))).join("")}</div></div>`).join("")}</div><div class="bar1"><button class="pill glass" value="no" formnovalidate>Cancel</button></div>`, () => true);
  g.onclick = (e) => { const b = e.target.closest("[data-c]"); if (b) { g.close(); done(b.dataset.c); } };
}
function pickAcc(title, list, done) { const g = $("#dlg"); dialog(`<h2>${title}</h2><div>${list.map((a) => `<button type="button" class="li" data-c="${a.id}">${accDisc(a)}<span class="grow">${esc(a.name)}</span><span class="val">${fx(a.balance)}</span></button>`).join("")}</div><div class="bar1"><button class="pill glass" value="no" formnovalidate>Cancel</button></div>`, () => true); g.onclick = (e) => { const b = e.target.closest("[data-c]"); if (b) { g.close(); done(b.dataset.c); } }; }
// ---------- look, reminders, installments, subscriptions ----------
const setPrefs = (v, m) => { const { id, ...o } = one("prefs"); return run(from("items").upsert({ id: id || "prefs", data: { min: 0, ...o, kind: "prefs", ...v } }), m); };
const LOOKS = [["light", "Light"], ["dark", "Dark"], ["day", "Beach day"], ["night", "Beach night"]], TOP = { light: "#F2F5F1", dark: "#0F1012", day: "#CFEAF5", night: "#0A1228" }, phoneLight = matchMedia("(prefers-color-scheme: light)");
// The theme in use. With "Follow the phone" the pair stays the same and the phone picks day or night.
function theme(v) { const auto = v.auto || v.look === "auto", l = TOP[v.look] ? v.look : "dark", beach = l === "day" || l === "night"; return !auto ? l : phoneLight.matches ? beach ? "day" : "light" : beach ? "night" : "dark"; }
function look() {
  let v = items && one("prefs"); try { if (v) { localStorage.setItem("look", v.look || "dark"); localStorage.setItem("auto", v.auto ? 1 : ""); localStorage.setItem("lang", v.lang || "en"); } else v = { look: localStorage.getItem("look"), auto: localStorage.getItem("auto") }; LANG.set(items ? v.lang : localStorage.getItem("lang")); } catch { LANG.set(items && one("prefs").lang); }
  const t = theme(v || {}), h = document.documentElement.dataset; h.look = t === "light" || t === "day" ? "light" : "dark"; if (t === "day" || t === "night") h.beach = t; else delete h.beach; document.querySelector("meta[name=theme-color]")?.setAttribute("content", TOP[t]);
}
// A small picture of Home in each theme.
const lookPic = (k) => { const [bg, card, line, fill, ink] = { light: ["#F2F5F1", "#fff", "#1C8A55", "#A9DDBD", "#08703A"], dark: ["#0F1012", "#28292E", "#3FD683", "#1D5637", "#3FD683"], day: ["#CFEAF5", "#fff", "#fff", "#7CC7D2", "#066632"], night: ["#0F1C36", "#243450", "#A9CBE8", "#23527A", "#4FE092"] }[k], b = k === "day" || k === "night"; return `<svg viewBox="0 0 160 100" aria-hidden="true"><path fill="${bg}" d="M0 0h160v100H0z"/>${k === "night" ? '<g fill="#fff"><circle cx="94" cy="14" r="1"/><circle cx="118" cy="30" r="1.3"/><circle cx="146" cy="12" r="1"/><circle cx="104" cy="40" r=".8"/><circle cx="150" cy="42" r="1"/></g><path d="M126 22l20-9" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>' : ""}<rect x="12" y="13" width="52" height="11" rx="3" fill="${ink}"/><path d="M0 58C24 60 34 42 62 43S116 56 160 52V${b ? 82 : 76}H0Z" fill="${fill}" ${b ? "" : 'opacity=".7"'}/><path d="M0 58C24 60 34 42 62 43S116 56 160 52" fill="none" stroke="${line}" stroke-width="2.5"/>${b ? `<path d="M0 78C30 73 60 84 90 78S140 74 160 79V100H0Z" fill="${k === "day" ? "#FBF2E4" : "#0D1626"}"/><path d="M20 55h16l-4 5h-8zM28 53V38l9 15z" fill="${k === "day" ? "#0B6074" : "#E8B65A"}"/>` : ""}<rect x="12" y="84" width="136" height="24" rx="5" fill="${card}"/></svg>`; };
const looks = (v) => `<div class="looks" role="group">${LOOKS.map(([k, t]) => `<button data-look="${k}" aria-pressed="${k === theme(v)}">${lookPic(k)}<span>${t}</span></button>`).join("")}</div><div class="box one">` + item({ attrs: `data-autolook role="switch" aria-checked="${!!(v.auto || v.look === "auto")}"`, lead: disc("smartphone", "ink"), name: "Follow the phone", sub: "Light by day, dark by night" }).replace(/<\/button>$/, '<span class="tg"></span></button></div>');
const remindDays = () => one("prefs").remind ?? 3;
const dueInput = () => ({ bills: K("bill"), tx, ticks: K("paid"), pockets, cards: K("card").map((c) => { const b = cardBill(c); return { id: c.id, name: c.name, due: c.due, owed: b.owed, own: b.own && { name: b.own.name, balance: b.own.balance } }; }) });
function sumSheet() { const s = safe(), row = (l, v) => v ? `<div><span>${l}</span><span class="bad">−${fx(v)}</span></div>` : ""; dialog(`<h2>What you can spend</h2><div class="sum"><div><span>In your spending accounts</span><span>${fx(s.cash)}</span></div>${row("The least you want to keep", s.min)}${row("Card bills not covered yet", s.cards)}${row("Bills before " + nice(s.until), s.bills)}${row("In your pockets", s.held)}${row("Still to put in pockets", s.goals)}<div><span>Left until ${s.pay ? "payday, " : ""}${nice(s.until)}</span><span class="${s.left < 0 ? "bad" : "good"}">${fx(s.left)}</span></div></div>${s.left > 0 ? `<p class="s">That is ${f0(Math.floor(s.left / s.days))} a day for ${s.days} ${s.days === 1 ? "day" : "days"}.</p>` : ""}<div class="bar1"><button class="pill glass" value="no" formnovalidate>Close</button></div>`, () => true); }
const planRow = (p) => { const n = p.rows.length, gone = n - p.rows.filter((x) => x.date >= iso(today())).length; return `<button class="li col pc" data-plan="${p.id}">${disc("layers", "ink")}<span class="row"><span>${esc(p.t.name || "No name")}</span><span class="val">${p.next ? fx(p.next.amount) + " a month" : fx(p.t.amount)}</span></span>${meter(gone, n)}<small>${p.next ? `Part ${p.next.n} of ${n} is due ${nice(p.next.date)}. ${fx(p.left)} left.` : "All paid"}</small></button>`; };
function planForm(t, p) {
  const c = find(t.account_id), d0 = p?.first || (() => { const n = cardDue(c || {}) || new Date(+today() + 30 * 864e5); return iso((n - today()) / 864e5 < 10 ? day(n.getFullYear(), n.getMonth() + 1, num(c?.due) || n.getDate()) : n); })(), say = (m) => m >= 1 ? `${fx(DUE.parts(t.amount, m)[0])} a month for ${m} ${m === 1 ? "month" : "months"}.` : "";
  const f = dialog(`<h2><span class="s">${esc(t.name || "This payment")}</span>Pay ${fx(t.amount)} in parts</h2><label>Number of months<input name="months" type="number" inputmode="numeric" min="1" max="60" step="1" required value="${p?.months || 10}"></label><p class="s" id="say" aria-live="polite">${say(p?.months || 10)}</p><label>First part is due<input name="first" type="date" required value="${d0}"></label><p class="s">Each month then counts only its own part as spending and in the card bill.</p>${ends("Save", p ? '<button type="button" id="del">Stop the installments</button>' : "")}`, (n) => run(from("items").upsert({ id: p?.id || "plan_" + t.id, data: { kind: "plan", tx: t.id, months: num(n.months), first: n.first, ...(p?.old ? { old: 1 } : {}) } }), "Saved"));
  f.months.oninput = () => { $("#say", f).textContent = say(num(f.months.value)); };
  const del = $("#del"); if (del) del.onclick = async () => { const { id, t: _, rows, left, next, ...data } = p; if (await run(from("items").delete().eq("id", id))) { $("#dlg").close(); toast("The full amount counts now.", () => run(from("items").insert({ id, data }))); } };
}
// A payment to the same place, about the same size and about a month apart, three times in a row.
function foundSubs() {
  const key = (n) => n.toLowerCase().replace(/[\d#*.,_-]+/g, " ").replace(/\s+/g, " ").trim(), g = {}, no = new Set(K("notsub").map((x) => x.key)), have = new Set(K("bill").map((b) => key(b.name))), billed = new Set(Object.values(hit).map((t) => t.id)), out = [];
  for (const t of tx) if (t.kind === "out" && t.name && key(t.name)) (g[key(t.name)] ??= []).push(t);
  for (const [k, l] of Object.entries(g)) {
    if (l.length < 3 || no.has(k) || have.has(k) || daysTo(l[0].date) < -40) continue; const like = l.filter((t) => Math.abs(t.amount - l[0].amount) <= l[0].amount * .1), run = [like[0]];
    for (const t of like.slice(1)) { const d = Math.round((D(run.at(-1).date) - D(t.date)) / 864e5); if (d < 26) break; if (d > 35) break; run.push(t); }
    if (run.length >= 3 && l.filter((t) => t.date >= run.at(-1).date).length <= run.length + 1 && !run.some((t) => billed.has(t.id))) out.push({ key: k, name: l[0].name, amount: l[0].amount, day: D(l[0].date).getDate(), cat: l[0].category_id || "", n: run.length });
  }
  return out;
}
function sheet(h, body, acts) { const g = $("#dlg"); dialog(`<h2>${h}</h2>${body}<div class="grid2">${acts.map(([k, t, look]) => `<button type="button" class="pill ${look || "glass"}" data-s="${k}">${t}</button>`).join("")}</div><button class="pill quiet wide" value="no" formnovalidate>Close</button>`, () => true); return new Promise((r) => { g.onclick = (e) => { const b = e.target.closest("[data-s]"); if (b) { g.close(); r(b.dataset.s); } }; }); }
async function openTx(id) {
  const t = tx.find((x) => x.id === id); if (!t) return; const mv = t.kind === "transfer", sh = K("share").filter((s) => s.tx === id), pl = plans.find((p) => p.tx === id), onCard = t.kind === "out" && find(t.account_id)?.kind === "card", pm = moves.find((m) => m.transaction_id === id);
  const rows = [["When", `${nice(t.date)}, ${t.time}`], mv ? ["Moved", `${esc(acctName(t.account_id) || "Unknown")} to ${esc(acctName(t.to_account_id) || "unknown")}`] : [t.kind === "in" ? "Into" : "From", esc(acctName(t.account_id) || "Not set")], ...(mv ? [] : [["Category", esc(t.refund_of ? "Paid back or refund" : catName(t.category_id))]]), ...(t.fee ? [["Fee", f2(t.fee)]] : []), ...(pl ? [["Installments", `${pl.rows.length - pl.rows.filter((x) => x.date >= iso(today())).length} of ${pl.rows.length} due, ${fx(pl.left)} left`]] : []), ...(t.note ? [["Note", esc(t.note)]] : []), ...sh.map((s) => [esc(s.person), s.closed ? "Will not pay back" : s.got >= num(s.amount) ? "Paid back" : fx(r2(num(s.amount) - s.got)) + " owed"]), ...(pm ? [["From pocket", esc(pocketOf(pm.pocket_id)?.name)]] : []), ["Recorded", t.source === "typed" ? "By you" : t.source === "statement" ? "From a statement" : "From a bank email"]];
  const a = await sheet(`<span class="s">${esc(t.name || (mv ? "Between my accounts" : "No name"))}</span><span class="mid ${t.kind === "in" ? "good" : mv ? "" : "bad"}">${t.kind === "in" ? "+" : mv ? "" : "−"}${f2(t.amount)}</span>`, `<div class="facts">${rows.map(([k, v]) => `<div><span class="s">${k}</span><span>${v}</span></div>`).join("")}</div>`, [["edit", "Change"], ...(t.kind === "out" ? [["split", sh.length ? "Change split" : "Split"], ["refund", "Refund"]] : []), ...(t.kind === "out" && pockets.length ? [["pk", pm ? "Change pocket" : "Use a pocket"]] : []), ...(onCard ? [["plan", pl ? "Installments" : "Pay in parts"]] : []), ["del", "Delete"]]);
  if (a === "edit") form("tx", { ...t }, id); else if (a === "del") remove("tx", id); else if (a === "split") split(t, sh); else if (a === "plan") planForm(t, pl); else if (a === "pk") pickPocket(t, pm);
  else if (a === "refund") dialog(`<h2>Refund from ${esc(t.name || "this shop")}</h2><label>Amount (baht)<input name="amount" type="number" inputmode="decimal" step="0.01" min="0.01" max="${t.amount}" value="${t.amount}" required></label><label>Date<input name="date" type="date" value="${iso(today())}" required></label>${ends()}`, (n) => run(from("transactions").insert({ occurred_at: n.date === iso(today()) ? new Date().toISOString() : at(n.date), kind: "in", amount: num(n.amount), account_id: t.account_id, payee: t.payee, refund_of: t.id }), "Saved. The refund lowers that spending."));
}
// Splitting: equal shares are worked out, and each can be changed.
function split(t, sh) {
  const people = [...new Set([...K("person").map((p) => p.name), ...K("share").map((s) => s.person)])], on = sh.length ? sh.map((s) => ({ n: s.person, v: num(s.amount), id: s.id })) : [], g = $("#dlg");
  const f = dialog(`<h2>Split ${fx(t.amount)}</h2><p class="s">Add who was there. You are always included.</p><div class="chips" id="ppl"></div><div class="addp"><input id="newp" placeholder="Name" aria-label="Name of a person" autocomplete="off"><button type="button" class="pill glass" id="addp">Add</button></div><div id="shares"></div>${ends("Save split")}`, async () => {
    const m = r2(t.amount - on.reduce((a, p) => a + num(p.v), 0)); if (m < 0) { toast("The shares are more than the payment."); return false; } if (on.some((p) => !(num(p.v) > 0))) { toast("Give each person a share."); return false; }
    const gone = sh.filter((s) => !on.some((p) => p.n === s.person)); if (gone.some((s) => s.got > 0)) { toast("Someone who paid back cannot be taken out."); return false; }
    for (const s of gone) { const r = await from("items").delete().eq("id", s.id); if (r.error) return run(r); }
    return run(on.length ? from("items").upsert(on.map((p) => ({ id: p.id || crypto.randomUUID(), data: { kind: "share", tx: t.id, person: p.n, amount: r2(num(p.v)) } }))) : null, on.length ? `Saved. ${fx(m)} counts as your spending.` : "Saved");
  });
  const even = () => { const x = Math.floor(t.amount / (on.length + 1) * 100) / 100; on.forEach((p) => p.v = x); }, my = () => fx(r2(t.amount - on.reduce((a, p) => a + num(p.v), 0)));
  const draw = () => { $("#ppl").innerHTML = [...new Set([...people, ...on.map((p) => p.n)])].map((n) => `<button type="button" class="chip ${on.some((p) => p.n === n) ? "black" : "glass"}" aria-pressed="${on.some((p) => p.n === n)}" data-p="${esc(n)}">${esc(n)}</button>`).join(""); $("#shares").innerHTML = on.length ? `<div class="li"><span class="grow">You</span><span class="val" id="mine">${my()}</span></div>` + on.map((p, i) => `<label class="li"><span class="grow">${esc(p.n)}</span><input class="amtin" type="number" inputmode="decimal" step="0.01" min="0" data-i="${i}" value="${p.v}"></label>`).join("") : ""; };
  const tog = (n) => { n = n.trim().slice(0, 40); if (!n) return; const i = on.findIndex((p) => p.n === n); if (i < 0) on.push({ n, v: 0, id: sh.find((s) => s.person === n)?.id }); else on.splice(i, 1); even(); draw(); };
  g.onclick = (e) => { const b = e.target.closest("[data-p]"); if (b) tog(b.dataset.p); else if (e.target.id === "addp") { if (!on.some((p) => p.n === $("#newp").value.trim())) tog($("#newp").value); $("#newp").value = ""; } }; g.oninput = (e) => { if (e.target.dataset.i) { on[+e.target.dataset.i].v = e.target.value; $("#mine").textContent = my(); } }; draw();
}
function payback(p) {
  const l = owedBy()[p] || [], t = r2(l.reduce((a, s) => a + num(s.amount) - s.got, 0)), into = spenders()[0] || K("account")[0]; if (!into) return form("account");
  const say = (v) => v > t ? `${fx(r2(v - t))} extra is saved as a gift.` : v > 0 && v < t ? `${fx(r2(t - v))} is still owed.` : `Settles all ${fx(t)}.`;
  dialog(`<h2>${esc(p)} paid you back</h2><label>Amount (baht)<input name="amount" type="number" inputmode="decimal" step="0.01" min="0.01" value="${t}" required></label><p class="s" id="say" aria-live="polite">${say(t)}</p>${ends()}`, async (n) => { const r = await run(rpc("pay_back", { person: p, amount: num(n.amount), account_id: into.id, at: new Date().toISOString() })); if (r) toast(`Saved into ${into.name}.${r.extra ? ` ${fx(r.extra)} extra is a gift.` : ""}`); return r; });
  $("#dlg").oninput = (e) => { $("#say").textContent = say(num(e.target.value)); };
}
async function openEv(key) {
  const n = today(), e = events(new Date(n.getFullYear(), n.getMonth(), 1), new Date(+n + 75 * 864e5)).find((x) => x.key === key); if (!e) return; if (e.group === "Card bill") return go("card:" + e.id.slice(4));
  const b = find(e.id), pid = "paid_" + key, p = pocketOf(b?.pocket_id), said = items.some((i) => i.id === pid);
  const mark = (no) => run(from("items").upsert({ id: pid, data: { kind: "paid", key, ...(no ? { no: 1 } : {}) } }), no ? "Marked as not paid" : "Marked as done");
  if (e.group === "Pockets") return fillPockets();
  if (e.paid) { const a = await sheet(esc(e.name), `<p class="s">${hit[key] ? `Matched to ${esc(hit[key].name || "a payment")}, ${fx(hit[key].amount)} on ${nice(hit[key].date)}.` : "You ticked this off."}</p>`, [["no", "It is not paid"], ...(b ? [["edit", "Change bill"]] : [])]); return a === "no" ? said && !hit[key] ? run(from("items").delete().eq("id", pid), "Marked as not paid") : mark(1) : form(b.group === "Insurance" ? "policy" : "bill", { ...b }, b.id); }
  const a = await sheet(`<span class="s">${esc(e.name)}</span><span class="mid">${fx(-e.amount)}</span>`, `<p class="s">Due ${soonWord(e.date)}. ${p ? `The ${esc(p.name)} pocket has ${fx(p.balance)}.` : "Pay it in your bank app, then record it here."}</p>`, [["pay", "Record payment", "black"], ["tick", "Just tick it off"], ...(b ? [["edit", "Change bill"]] : [])]);
  if (a === "tick") mark(); else if (a === "edit") form(b.group === "Insurance" ? "policy" : "bill", { ...b }, b.id);
  else if (p) usePocket({ p: p.id, name: b.name, amount: -e.amount, cat: b.category_id, then: () => from("items").upsert({ id: pid, data: { kind: "paid", key } }) }); else openAdd({ amt: String(-e.amount), cat: b?.category_id || "", name: e.name, then: () => from("items").upsert({ id: pid, data: { kind: "paid", key } }).then(load) });
}
async function openAcc(id) {
  if (find(id)?.acctKind === "investment") return openInv(id);
  const a = find(id), l = tx.filter((t) => t.account_id === id || t.to_account_id === id).slice(0, 4), h = held(id), hand = ["wallet", "cash"].includes(a.acctKind);
  const r = await sheet(`<span class="s">${esc(a.name)}</span><span class="mid">${f2(a.balance)}</span>`, `<p class="s">${h ? `${fx(r2(a.balance - h))} is free and ${fx(h)} is in pockets. ` : ""}${a.since ? `Balance confirmed ${ago(a.since)}.` : ""}${hand ? " Change the balance to what you really have, and the difference is saved as spending." : ""}</p><div class="facts">${l.map((t) => `<div><span>${esc(t.name || "Between my accounts")}</span><span class="${t.kind === "in" || t.to_account_id === id ? "good" : "bad"}">${t.kind === "in" || t.to_account_id === id ? "+" : "−"}${fx(t.amount)}</span></div>`).join("")}</div>`, [["edit", hand ? "Change or count" : "Change"], ["move", "Move money"], ...(a.acctKind === "bank" ? [["up", "Upload statement"]] : []), ["pk", h ? "See pockets" : "Divide into pockets"]]);
  if (r === "edit") form("account", { ...a }, id); else if (r === "pk") pockets.length ? go("pockets") : form("pocket", { account_id: id }); else if (r === "up") { U = { off: new Set(), acc: id }; go("upload"); } else openAdd({ dir: "transfer", acc: id });
}
function list() {
  const el = $("#list"); if (!el) return; const s = st.q.toLowerCase(), only = st.only, r = tx.filter((t) => (s || !st.recs || t.date.startsWith(st.recs)) && (!st.kind || t.kind === st.kind) && (!only || mainOf(t.category_id)?.id === only) && (!st.acct || t.account_id === st.acct || t.to_account_id === st.acct) && (!s || (t.name + " " + catName(t.category_id) + " " + t.note + " " + acctName(t.account_id)).toLowerCase().includes(s)));
  const dayOut = (d) => { const v = r2(parts.filter((p) => p.date === d).reduce((a, p) => a + p.amount, 0)); return v > 0 && !s && !st.kind && !only && !st.acct ? fx(v) + " spent" : ""; }, byDay = {}; for (const t of r.slice(0, 250)) (byDay[t.date] ??= []).push(t); const out = r2(parts.filter((p) => (!st.recs || p.date.startsWith(st.recs)) && (!only || mainOf(p.cat)?.id === only)).reduce((a, p) => a + p.amount, 0));
  el.innerHTML = (s || st.kind || st.acct ? `<p class="s count">${r.length} ${r.length === 1 ? "record" : "records"}${st.kind ? ", " + fx(r2(r.reduce((a, t) => a + t.amount, 0))) : ""}</p>` : `<p class="s count">${fx(out)} spent. Moves between your own accounts are not counted.</p>`) + (r.length ? rail(Object.entries(byDay).map(([d, l]) => [dayWord(d) + (d.slice(0, 4) === thisYm().slice(0, 4) ? "" : " " + d.slice(0, 4)), dayOut(d), l.map(txo)])) : empty("Nothing here", s ? "Try another word." : "Payments show up here as bank emails arrive, or when you add them.")) + (r.length > 250 ? '<p class="s">Showing the newest 250. Choose a month to see older ones.</p>' : "");
}
const pos = {}; const cur = () => route.at(-1);
function go(r, deep) { pos[cur()] = scrollY; if (!deep && TABS.some((t) => t[0] === r)) { route = [r]; st.sel = ""; } else if (cur() !== r) route.push(r); render(); scrollTo(0, 0); }
function back() { route.pop(); if (!route.length) route = ["home"]; render(); scrollTo(0, pos[cur()] || 0); }
function render() {
  if (!items) return; const [v, id] = cur().split(":"), f = document.activeElement?.id, at0 = f === "q" ? $("#q").selectionStart : 0;
  document.body.dataset.v = v;
  const at = $("#cats")?.scrollLeft || 0;
  $("#app").innerHTML = v === "home" && !accts().length ? top("Your money, in one place") + empty("Start with your accounts", "Add your bank accounts, wallets and cash. New bank emails are then recorded for you.", btn("Add an account", 'data-new="account"', "black")) : P[v](id);
  const row = $("#cats"), on = row?.querySelector("[aria-pressed=true]"); if (row) { row.scrollLeft = at; if (on) row.scrollLeft = Math.max(Math.min(at, on.offsetLeft - row.offsetLeft), on.offsetLeft - row.offsetLeft + on.offsetWidth + 26 - row.clientWidth); }
  const n = questions().length, tab = ([k, p, t]) => `<button data-go="${k}" ${route[0] === k ? 'class="on" aria-current="page"' : ""}>${pic(p)}<span${k === "home" ? ' data-th="หน้าหลัก"' : ""}>${t}</span>${k === "home" && n && cur() !== "home" ? `<i class="dot" aria-label="${n} to answer"></i>` : ""}</button>`;
  $("#dock").innerHTML = `<nav class="nav" aria-label="Main">${tab(TABS[0])}${tab(TABS[1])}<button class="add" data-add="out" aria-label="Add">${pic("plus")}</button>${tab(TABS[2])}${tab(TABS[3])}</nav>`;
  list();
  if (f === "q" && $("#q")) { $("#q").focus(); $("#q").setSelectionRange(at0, at0); }
}

// ---------- forms ----------
let tt; function toast(m, fn, word = "Undo") { const t = $("#toast"); t.textContent = m; if (fn && word) { const b = document.createElement("button"); b.textContent = word; b.onclick = () => { t.hidden = true; fn(); }; t.append(b); } t.hidden = !m; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 8000); }
function dialog(html, submit) { const g = $("#dlg"); g.innerHTML = `<form method="dialog" class="stackf">${html}</form>`; g.oninput = g.onclick = null; if (!g.open) g.showModal(); const f = $("form", g); f.onsubmit = async (e) => { e.preventDefault(); if (e.submitter?.value === "no") return g.close(); const b = $(".go", f); const was = b?.textContent; if (b) { b.disabled = true; b.textContent = "Saving…"; } const ok = await submit(Object.fromEntries(new FormData(f)), f, e.submitter?.value); if (ok) g.close(); else if (b) { b.disabled = false; b.textContent = was; } }; return f; }
const ends = (t = "Save", x = "") => `<div class="bar1"><button value="no" formnovalidate class="pill glass">Cancel</button><button class="go pill black" value="save">${t}</button></div>${x.replace("<button", '<button class="txt bad wide"')}`;
const tail = (a) => { const d = digits(a.mask || "")[0]; return d ? "•• " + esc(d) : ""; };
const last4 = (m) => digits(m || "")[0]?.slice(-4) || "";
const digits = (s) => s.split(/[,\s]+/).map((x) => x.replace(/\D/g, "").slice(-5)).filter(Boolean);
async function saveKind(kind, id, n, o) {
  if (kind === "tx") {
    const mv = n.dir === "transfer", keep = o.review?.filter((r) => !(r === "category" && (mv || n.category_id)) && !(["own_account", "wallet"].includes(r) && (!mv || n.to_account_id)) && !(r === "account" && n.account_id)) || [];
    if (mv && (!n.to_account_id || n.to_account_id === n.account_id)) { toast("Choose two different accounts."); return false; }
    const same = o.date === n.date && o.time === n.time;
    const rec = { occurred_at: same && o.occurred_at ? o.occurred_at : n.date === bkkDay(Date.now()) && n.time === bkkTime(Date.now()) ? new Date().toISOString() : at(n.date, n.time), kind: n.dir, amount: r2(n.amount), account_id: n.account_id || null, to_account_id: mv ? n.to_account_id : null, category_id: mv ? null : n.category_id || null, payee: n.name.trim(), note: n.note || "", review: id ? keep : !mv && !n.category_id ? ["category"] : [], ...(n.dir === "in" ? {} : { refund_of: null }) };
    if (!id) { const w = await from("transactions").insert({ id: o.newId, ...rec }); if (w.error) return run(w); if (n.alert) await from("alerts").update({ status: "closed", body: null }).eq("id", n.alert); return run(null, "Saved"); }
    const pm = moves.find((m) => m.transaction_id === id); if (pm && (n.dir !== "out" || o.amount !== rec.amount)) { const d = await (n.dir !== "out" ? from("pocket_moves").delete().eq("id", pm.id) : from("pocket_moves").update({ amount: -rec.amount }).eq("id", pm.id)); if (d.error) return run(d); }
    const u = await from("transactions").update(rec).eq("id", id); if (u.error) return run(u);
    if (!mv && rec.category_id && rec.category_id !== o.category_id && rec.payee) return run(rpc("answer", { p_tx: id, p_category: rec.category_id }), `Saved. New payments to ${rec.payee} will use ${catName(rec.category_id)}.`);
    return run(null, "Saved");
  }
  if (["account", "card", "asset", "debt"].includes(kind)) {
    if (!n.name.trim() && !last4(n.mask)) { toast("Type a nickname or the last digits."); return false; }
    const bal = r2(kind === "account" ? n.balance : kind === "asset" ? n.value : kind === "card" ? -n.owed : -n.value), was = id ? o.balance : null, a = { name: n.name.trim() || last4(n.mask), kind: kind === "account" ? n.kind === "fixed" ? "bank" : n.kind : kind }; if (kind === "asset") Object.assign(a, sorted(o.id ? o : { kind: "asset" }, n.cat));
    if (kind === "account") Object.assign(a, { bank: n.bank.trim(), match_digits: digits(n.mask), use_for: n.kind === "investment" ? "invest" : n.kind === "fixed" ? "save" : n.role, details: n.kind === "investment" ? { ...(num(n.cost) !== num(o.cost) || !(o.costAt || o.cat) ? { cost: r2(num(n.cost)), costAt: new Date().toISOString() } : { cost: num(o.cost), costAt: o.costAt || "" }), cat: n.cat } : n.kind === "fixed" ? { cat: "fixed" } : {} }); if (kind === "card") { const { name, bank, mask, owed, ...details } = n; Object.assign(a, { bank: bank.trim(), match_digits: digits(mask), details: { ...Object.fromEntries(Object.entries(o).filter(([k]) => ["promos", "note", "order"].includes(k))), ...details } }); }
    const missed = id && ["wallet", "cash"].includes(a.kind) && bal < was;
    if ((!id || bal !== was) && !missed) Object.assign(a, { anchor_balance: bal, anchor_at: new Date().toISOString() });
    const r = await (id ? from("accounts").update(a).eq("id", id) : from("accounts").insert(a)); if (r.error) return run(r);
    if (missed) return run(from("transactions").insert({ occurred_at: new Date().toISOString(), kind: "out", amount: r2(was - bal), account_id: id, category_id: cats.find((c) => c.name === "Other" && c.type === "spending" && !c.parent_id)?.id, payee: "Payments not recorded", source: "typed" }), `Saved. ${f2(r2(was - bal))} was added as spending under Other.`);
    return run(null, "Saved");
  }
  if (kind === "pocket") { const p = { name: n.name.trim(), account_id: n.account_id, split: r2(n.split), target: r2(n.target), due: n.due || null }; if (id) return run(from("pockets").update(p).eq("id", id), "Saved"); const w = await from("pockets").insert({ id: o.newId, ...p }); return w.error || !num(n.have) ? run(w, "Saved") : run(from("pocket_moves").insert({ pocket_id: o.newId, amount: r2(n.have), note: "Set aside at the start" }), "Saved"); }
  if (kind === "policy") { const main = cats.find((c) => c.name === "Insurance" && !c.parent_id && c.type === "spending"); n = { ...n, group: "Insurance", category_id: (cats.find((c) => c.parent_id === main?.id && c.name === ({ "Critical illness": "Health" }[n.type] || n.type)) || main)?.id || "" }; kind = "bill"; }
  if (kind === "promo") { const c = find(o.card), list = [...(c.promos || [])]; if (!n.category_id) { toast("Choose a category."); return false; } if (o.n != null) list[o.n] = n; else list.push(n); return run(cardDetails(c, { promos: list }), "Saved"); }
  if (kind === "plan") {
    if (!n.account_id) { toast("Add the card first."); return false; }
    const w = await from("transactions").upsert({ id: o.newId, occurred_at: new Date().toISOString(), kind: "out", amount: r2(n.left), account_id: n.account_id, category_id: n.category_id || null, payee: n.name.trim(), review: n.category_id ? [] : ["category"] }); if (w.error) return run(w);
    return run(from("items").upsert({ id: "plan_" + o.newId, data: { kind: "plan", tx: o.newId, months: num(n.months), first: n.first, old: 1 } }), "Saved");
  }
  if (kind === "limit" && K("limit").some((l) => l.id !== id && (l.category_id || "") === n.category_id)) { toast("That already has a limit."); return false; }
  if (kind === "bill" && !id) n.since = iso(today()); if (kind === "bill" && n.every === "year" && !n.month) { toast("Choose the month."); return false; }
  const { id: _, newId, ...old } = o; return run(from("items").upsert({ id: id || newId, data: { ...old, ...n, kind } }), "Saved");
}
function form(kind, o = {}, id = "", title = "") {
  o = { ...o, newId: crypto.randomUUID() }; // the same save sent twice is kept once
  const FK = F[kind].filter(([k]) => !(id && k === "have")).map(([k, l, t]) => { const hd = HEADS[kind]?.[k]; return (hd ? `<h3 class="fh">${hd}</h3>` : "") + field(k, l, t); }).join("");
  function field(k, l, t) {
    const key = kind === "account" && k === "kind" ? "acctKind" : k, v = k === "kind" && o.cat === "fixed" && o.acctKind === "bank" ? "fixed" : k === "name" && ["account", "card"].includes(kind) && o.name && o.name === last4(o.mask) ? "" : o[key] ?? (t === "d" ? iso(today()) : t === "t" ? bkkTime(Date.now()) : ""), a = `id="f-${k}" name="${k}"`;
    const op = Array.isArray(t) ? t.map((x) => Array.isArray(x) ? x : [x, x]) : t === "a" ? [["", k === "to_account_id" ? "Choose an account" : "Not set"], ...accts().map((i) => [i.id, i.name])] : t === "ca" ? K("card").map((i) => [i.id, i.name]) : t === "pk" ? [["", "No pocket"], ...pockets.map((p) => [p.id, p.name])] : t === "ha" ? K("account").filter((i) => i.acctKind !== "investment").map((i) => [i.id, i.name]) : null;
    if (op) return `<label data-f="${k}">${l}<select ${a}>${op.map((x) => `<option value="${esc(x[0])}" ${x[0] === v ? "selected" : ""}>${esc(x[1])}</option>`).join("")}</select></label>`;
    if (t === "ac") return `<label data-f="${k}">${l}<select ${a} ${!id && /agroup:(lock|prop)/.test(cur()) ? "required" : ""}>${acatOptions(o.cat || "", kind === "asset" ? ["prop", "use", "inv", "lock"] : ["inv", "lock"])}</select></label>`;
    if (t === "c") return `<label data-f="${k}">${l}<select ${a}>${kind === "tx" ? "" : `<option value="">${kind === "limit" ? "Everything" : "None"}</option>${catOptions("spending", v)}`}</select></label>`;
    return `<label data-f="${k}">${l}<input ${a} type="${["n", "p", "m"].includes(t) ? "number" : t === "d" || t === "od" ? "date" : t === "t" ? "time" : "text"}" ${t === "n" ? 'step="0.01"' : t === "p" ? 'step="0.01" min="0.01" inputmode="decimal"' : t === "m" ? 'step="1" min="1" max="60" inputmode="numeric"' : ""} ${["o", "n", "od"].includes(t) ? "" : "required"} value="${esc(v)}"></label>`;
  }
  const f = dialog(`<h2>${title || (id ? "Change" : "Add") + " " + LABEL[kind]}</h2>${FK}${ends("Save", id && !["tax", "salary", "prefs"].includes(kind) ? '<button type="button" id="del">Delete</button>' : "")}`, async (raw) => { const n = { ...raw }; for (const [k, , t] of F[kind]) if (t === "n" || t === "p") n[k] = num(raw[k]); if (o.alert) n.alert = o.alert; return saveKind(kind, id, n, o); });
  if (kind === "tx") { const sync = (first) => { const d = f.dir.value, s = f.category_id, keep = first === true ? o.category_id : s.value; $("[data-f=to_account_id]", f).hidden = d !== "transfer"; $("[data-f=category_id]", f).hidden = d === "transfer"; if (d !== "transfer") s.innerHTML = '<option value="">Not sorted yet</option>' + catOptions(d === "in" ? "income" : "spending", keep); }; f.dir.onchange = sync; sync(true); }
  if (kind === "account") { const sync = () => { const k = f.kind.value, hide = { cost: k !== "investment", cat: k !== "investment", role: k === "investment" || k === "fixed", bank: ["cash", "investment"].includes(k), mask: ["cash", "investment"].includes(k) }; for (const x in hide) $(`[data-f=${x}]`, f).hidden = hide[x]; f.cat.disabled = hide.cat; $(".fh", f).hidden = hide.bank; }; f.kind.onchange = sync; sync(); }
  if (kind === "bill" || kind === "policy") { const sync = () => { $("[data-f=month]", f).hidden = f.every.value !== "year"; }; f.every.addEventListener("change", sync); sync(); }
  const del = $("#del"); if (del) del.onclick = () => remove(kind, id, o);
}
const cardDetails = (c, more) => { const { id, name, bank, mask, owed, balance, kind, type, ...d } = c; return from("accounts").update({ details: { ...d, ...more } }).eq("id", id); };
async function remove(kind, id, o) {
  const g = $("#dlg");
  if (kind === "tx") { const data = (await from("transactions").select().eq("id", id)).data?.[0], pm = (await from("pocket_moves").select().eq("transaction_id", id)).data || [], sh = [...K("share"), ...K("plan"), ...K("div")].filter((s) => s.tx === id); if (!data) return toast("Not removed. Try again."); if (await run(from("transactions").delete().eq("id", id))) { g.close(); toast("Deleted", async () => { const r = await from("transactions").insert(data); if (!r.error && pm.length) await from("pocket_moves").insert(pm); if (!r.error && sh.length) await from("items").insert(sh.map(({ id, got, ...data }) => ({ id, data }))); run(r); }); } return; }
  if (["account", "card", "asset", "debt"].includes(kind)) { if (await run(from("accounts").update({ archived: true }).eq("id", id))) { g.close(); toast("Removed. Its past records are kept.", () => run(from("accounts").update({ archived: false }).eq("id", id))); } return; }
  if (kind === "promo") { const c = find(o.card); if (await run(cardDetails(c, { promos: c.promos.filter((_, i) => i !== o.n) }))) { g.close(); toast("Removed", () => run(cardDetails(c, { promos: c.promos }))); } return; }
  if (kind === "pocket") { if (Math.abs(o.balance) > 0.004) return toast("Move its money out first, so it is free to spend again."); const { balance, added, newId, kind: _, ...p } = o; if (await run(from("pockets").delete().eq("id", id))) { g.close(); toast("Deleted", () => run(from("pockets").insert(p))); } return; }
  const { id: _, newId, ...data } = o; if (await run(from("items").delete().eq("id", id))) { g.close(); toast("Deleted", () => run(from("items").insert({ id, data }))); }
}
function catForm(c, parent, type) {
  const mains = cats.filter((x) => x.type === (c?.type || type) && !x.parent_id && x.id !== c?.id), used = c ? tx.filter((t) => t.category_id === c.id).length : 0, kids = c ? cats.filter((x) => x.parent_id === c.id).length : 0;
  dialog(`<h2>${c ? c.parent_id ? "Change category" : "Change group" : parent ? "Add to " + esc(parent.name) : "Add a group"}</h2><label>Name<input name="name" required value="${esc(c?.name || "")}"></label>${c?.parent_id ? `<label>Under<select name="parent">${mains.map((m) => `<option value="${m.id}" ${m.id === c.parent_id ? "selected" : ""}>${esc(m.name)}</option>`).join("")}</select></label>` : ""}${ends("Save", c ? '<button type="button" id="del">Remove</button>' : "")}`,
    async (n) => { if (c && !one("ring").id && ringIds().includes(c.id)) { const k = await from("items").upsert({ id: "ring", data: { kind: "ring", ids: ringIds() } }); if (k.error) return run(k); } return run(c ? from("categories").update({ name: n.name.trim(), ...(c.parent_id ? { parent_id: n.parent } : {}) }).eq("id", c.id) : from("categories").insert({ name: n.name.trim(), type: c?.type || type || parent.type, parent_id: parent?.id || null }), "Saved"); });
  const d = $("#del"); if (d) d.onclick = () => {
    if (kids) return toast(`Move or remove the ${kids} under ${c.name} first.`);
    dialog(`<h2>Remove ${esc(c.name)}</h2>${used ? `<label>Move its ${used} ${used === 1 ? "record" : "records"} to<select name="to" required><option value="">Choose a category</option>${cats.filter((x) => x.type === c.type && !x.parent_id).map((m) => `<optgroup label="${esc(m.name)}">${[m, ...cats.filter((x) => x.parent_id === m.id)].filter((x) => x.id !== c.id).map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join("")}</optgroup>`).join("")}</select></label>` : "<p>No records use it.</p>"}${ends("Remove")}`,
      async (n) => { if (used) { for (const t of ["transactions", "rules"]) { const r = await from(t).update({ category_id: n.to }).eq("category_id", c.id); if (r.error) return run(r); } } return run(from("categories").delete().eq("id", c.id), "Removed"); });
  };
}
function sortAssets() {
  const l = unsorted();
  dialog(`<h2>Choose categories</h2>${l.map((x) => `<label>${esc(x.name)}, ${f0(x.balance)}<select name="${x.id}">${acatOptions("", x.kind === "asset" ? ["prop", "use", "inv", "lock"] : ["inv", "lock"])}</select></label>`).join("")}${ends()}`, async (n) => { for (const x of l) if (n[x.id]) { const r = await from("accounts").update(sorted(x, n[x.id])).eq("id", x.id); if (r.error) return run(r); } return run(null, "Saved"); });
}
function acatForm(c, group) {
  const used = c ? holds().filter((x) => acatId(x) === c.id) : [];
  dialog(`<h2>${c ? "Change category" : "Add to " + GROUPS[group][0]}</h2><label>Name<input name="name" required value="${esc(c?.name || "")}"></label>${ends("Save", c?.own ? '<button type="button" id="del">Remove</button>' : "")}`, (n) => run(from("items").upsert(c && !c.own ? { id: "acat_" + c.id, data: { kind: "acat", key: c.id, name: n.name.trim() } } : { id: c?.id || crypto.randomUUID(), data: { kind: "acat", group: c?.group || group, name: n.name.trim() } }), "Saved"));
  const d = $("#del"); if (d) d.onclick = () => used.length ? toast(`Choose another category for ${used.map((x) => x.name).join(", ")} first.`) : remove("acat", c.id, find(c.id));
}
function usePocket(o = {}) {
  dialog(`<h2>Pay a bill from a pocket</h2><p class="soft">Pay it in your bank app first. This records the payment and lowers the pocket.</p><label>Pocket<select name="p">${pockets.map((p) => `<option value="${p.id}" ${p.id === o.p ? "selected" : ""}>${esc(p.name)}, ${f2(p.balance)}</option>`).join("")}</select></label><label>Paid to<input name="name" required value="${esc(o.name || "")}"></label><label>Amount (baht)<input name="amount" type="number" inputmode="decimal" step="0.01" min="0.01" required value="${o.amount || ""}"></label><label>Date<input name="date" type="date" value="${iso(today())}" required></label><label>Category<select name="cat" required><option value="">Choose a category</option>${catOptions("spending", o.cat)}</select></label>${ends()}`,
    async (n) => { const when = n.date === bkkDay(Date.now()) ? new Date().toISOString() : at(n.date), p = pockets.find((x) => x.id === n.p), t = await from("transactions").insert({ occurred_at: when, kind: "out", amount: num(n.amount), account_id: p.account_id, category_id: n.cat, payee: n.name.trim() }); if (t.error) return run(t); if (o.then) await o.then(); return run(from("pocket_moves").insert({ pocket_id: p.id, transaction_id: t.data[0].id, amount: -num(n.amount), at: when }), "Saved"); });
}

// ---------- what the buttons do ----------
const two = (s) => s.split("|"), saveCat = (id, c) => run(rpc("answer", { p_tx: id, p_category: c })).then((r) => r && toast(`Filed under ${catShort(c)}${r > 1 ? `, with ${r - 1} more like it` : ""}`));
const own = (id, a) => run(rpc("answer", { p_tx: id, p_to_account: a }), "Saved as your own transfer");
function fillGap(id, cat, acc) { const g = gaps.find((x) => x.tx_id === id), x = num(g.gap), w = { occurred_at: new Date(new Date(g.until) - 1000).toISOString(), amount: Math.abs(x) }; return run(from("transactions").insert(acc ? { ...w, kind: "transfer", account_id: x > 0 ? acc : g.account_id, to_account_id: x > 0 ? g.account_id : acc } : { ...w, kind: x > 0 ? "in" : "out", account_id: g.account_id, category_id: cat, payee: catShort(cat) }), "Saved. The balance matches now."); }
// ---------- pockets ----------
function fillPockets() {
  const l = pockets.filter((p) => share(p) > addedNow(p)), ps = l.length ? l : pockets, home = [...new Set(ps.map((p) => acctName(p.account_id)))].join(" and "); if (!ps.length) return form("pocket", { account_id: spenders()[0]?.id });
  dialog(`<h2>Fill your pockets</h2><p class="s">Nothing moves in your bank. The money stays in ${esc(home)} and is only marked, so you do not spend it.</p>${ps.map((p) => `<label class="li">${pkDisc(p)}<span class="grow">${esc(p.name)}<small>has ${fx(p.balance)}</small></span><input class="amtin" name="${p.id}" type="number" inputmode="decimal" step="0.01" min="0" value="${Math.max(0, r2(share(p) - addedNow(p))) || ""}" placeholder="0" aria-label="${esc(p.name)}, baht"></label>`).join("")}${ends("Fill")}`,
    async (n) => { const v = Object.entries(n).filter(([, x]) => num(x) > 0).map(([id, x]) => ({ id: crypto.randomUUID(), pocket_id: id, amount: r2(num(x)), note: "Filled" })); if (!v.length) { toast("Type an amount first."); return false; } const ok = await run(from("pocket_moves").insert(v)); if (ok) toast(`${fx(r2(v.reduce((a, x) => a + x.amount, 0)))} is set aside.`, async () => { for (const x of v) await from("pocket_moves").delete().eq("id", x.id); run(null); }); return ok; });
}
function movePocket(o = {}) {
  if (!pockets.length) return; const op = (pick, free) => `<option value="" ${pick ? "" : "selected"}>${free}</option>` + pockets.map((p) => `<option value="${p.id}" ${p.id === pick ? "selected" : ""}>${esc(p.name)}, ${fx(p.balance)}</option>`).join("");
  dialog(`<h2>Move money</h2><label>From<select name="a">${op(o.a, "Free money")}</select></label><label>To<select name="b">${op(o.b ?? (o.a ? "" : pockets[0].id), "Free money")}</select></label><label>Amount (baht)<input name="amount" type="number" inputmode="decimal" step="0.01" min="0.01" required></label>${ends("Move")}`, async (n) => {
    const a = pocketOf(n.a), b = pocketOf(n.b), v = r2(num(n.amount)); if (n.a === n.b) { toast("Choose two different places."); return false; } if (a && b && a.account_id !== b.account_id) { toast("Those pockets are in two different accounts. Move the money in your bank first."); return false; }
    return run(from("pocket_moves").insert([...(a ? [{ pocket_id: a.id, amount: -v, note: b ? "To " + b.name : "Back to free money" }] : []), ...(b ? [{ pocket_id: b.id, amount: v, note: a ? "From " + a.name : "Put in" }] : [])]), "Moved");
  });
}
async function openPocket(id) {
  const p = pocketOf(id), l = moves.filter((m) => m.pocket_id === id).slice(0, 5);
  const a = await sheet(`<span class="s">${esc(p.name)}</span><span class="mid">${f2(p.balance)}</span>`, `<p class="s">In ${esc(acctName(p.account_id))}.${num(p.target) ? ` ${p.balance >= num(p.target) ? "It has all you need." : `${fx(r2(num(p.target) - p.balance))} more to reach ${fx(num(p.target))}${p.due ? " by " + nice(p.due) : ""}.`}` : ""}</p><div class="facts">${l.map((m) => `<div><span>${esc(tx.find((t) => t.id === m.transaction_id)?.name || m.note || "Moved")}<small>${nice(bkkDay(m.at))}</small></span><span class="${m.amount < 0 ? "bad" : "good"}">${m.amount < 0 ? "−" : "+"}${fx(Math.abs(m.amount))}</span></div>`).join("")}</div>`, [["in", "Put money in", "black"], ["out", "Take money out"], ["pay", "Pay a bill"], ["edit", "Change"]]);
  if (a === "in") movePocket({ b: id }); else if (a === "out") movePocket({ a: id, b: "" }); else if (a === "pay") usePocket({ p: id }); else form("pocket", { ...p }, id);
}
const usePk = (t, id, m) => run(from("pocket_moves").upsert({ id: m?.id || crypto.randomUUID(), pocket_id: id, transaction_id: t.id, amount: -t.amount, at: t.occurred_at }), `Taken from ${pocketOf(id).name}`);
function pickPocket(t, m) { const g = $("#dlg"); dialog(`<h2>Which pocket paid for this?</h2><div>${pockets.map((p) => `<button type="button" class="li" data-c="${p.id}">${pkDisc(p)}<span class="grow">${esc(p.name)}</span><span class="val">${fx(p.balance)}</span></button>`).join("")}${m ? `<button type="button" class="li" data-c="none">${disc("wallet", "ivory")}<span class="grow">None, it was free money</span></button>` : ""}</div><div class="bar1"><button class="pill glass" value="no" formnovalidate>Cancel</button></div>`, () => true); g.onclick = (e) => { const b = e.target.closest("[data-c]"); if (!b) return; g.close(); if (b.dataset.c === "none") run(from("pocket_moves").delete().eq("id", m.id), "Saved"); else usePk(t, b.dataset.c, m); }; }

// ---------- investments ----------
async function openInv(id) {
  const a = find(id), d = r2(a.balance - putIn(a)), y = r2(divs().filter((x) => x.acct === id).reduce((s, x) => s + x.t.amount, 0));
  const r = await sheet(`<span class="s">${esc(a.name)}</span><span class="mid">${f2(a.balance)}</span>`, `<div class="facts"><div><span class="s">Value set</span><span>${ago(a.since)}</span></div>${hasCost(a) ? `<div><span class="s">You put in</span><span>${fx(putIn(a))}</span></div><div><span class="s">Gain</span><span class="${d < 0 ? "bad" : "good"}">${d < 0 ? "−" : "+"}${fx(Math.abs(d))}</span></div>` : ""}${y ? `<div><span class="s">Dividends so far</span><span class="good">+${fx(y)}</span></div>` : ""}</div>`, [["val", "Update value", "black"], ["div", "Add dividend"], ["buy", "Put money in"], ["edit", "Change"]]);
  if (r === "div") dividend(id); else if (r === "buy") openAdd({ dir: "transfer", to: id }); else if (r === "edit") form("account", { ...a }, id);
  else dialog(`<h2><span class="s">${esc(a.name)}</span>What is it worth now?</h2><label>Value (baht)<input name="v" type="number" inputmode="decimal" step="0.01" min="0" required value="${a.balance}"></label>${ends()}`, (n) => run(from("accounts").update({ anchor_balance: r2(num(n.v)), anchor_at: new Date().toISOString() }).eq("id", id), "Saved"));
}
function dividend(id) {
  const l = K("account").filter((a) => a.acctKind === "investment"), c = cats.find((x) => x.name === "Fund dividends" && x.type === "income") || cats.find((x) => x.name === "Interest and dividends"); if (!l.length) return;
  dialog(`<h2>Add a dividend</h2><label>From<select name="a">${l.map((a) => `<option value="${a.id}" ${a.id === id ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select></label><label>Amount you received (baht)<input name="amount" type="number" inputmode="decimal" step="0.01" min="0.01" required></label><label>Paid into<select name="to">${K("account").filter((a) => a.acctKind !== "investment").map((a) => `<option value="${a.id}">${esc(a.name)}</option>`).join("")}</select></label><label>Date<input name="date" type="date" required value="${iso(today())}" max="${iso(today())}"></label>${ends()}`, async (n) => {
    const w = await from("transactions").insert({ occurred_at: n.date === iso(today()) ? new Date().toISOString() : at(n.date), kind: "in", amount: r2(num(n.amount)), account_id: n.to, category_id: c?.id || null, payee: acctName(n.a), review: c ? [] : ["category"] }); if (w.error) return run(w); return run(from("items").insert({ data: { kind: "div", tx: w.data[0].id, acct: n.a } }), "Saved"); });
}

// ---------- statements and slips ----------
const askPassword = (wrong) => new Promise((ok) => { let v = null; dialog(`<h2>${wrong ? "That password did not work" : "This file has a password"}</h2><p class="s">Your bank sets it, often your birth date or numbers from your ID card. The email with the statement says which. It is used once on this device and not saved.</p><label>Password<input name="p" type="password" autocomplete="off" required></label>${ends("Open")}`, (n) => { v = n.p; return true; }); $("#dlg").addEventListener("close", () => ok(v), { once: true }); });
const readOpts = () => ({ card: find(U.acc)?.kind === "card", today: iso(today()) });
async function takeFile(f) {
  if (f.size > 2e7) return toast("That file is too large."); U.busy = true; render(); let r; try { r = await READ.file(f, readOpts(), askPassword); } catch (e) { console.error(e?.message); U.busy = false; render(); return toast(e?.message === "library" ? "The PDF reader did not load. Check your connection and try again." : "That file could not be read. Try the CSV or Excel version, or paste the rows."); }
  U.busy = false; if (!r) return render(); if (r.empty) { render(); return toast("That PDF is a picture with no words in it. Paste the rows, or download the statement again from your bank."); }
  const m = r.digits && accts().find((a) => a.id !== U.acc && last4(a.mask) === r.digits); if (m && last4(find(U.acc)?.mask) !== r.digits && (m.kind === "card") === (find(U.acc)?.kind === "card")) { U.acc = m.id; toast(`This statement is for ${m.name}.`); } gotRows(r);
}
const takeText = (t) => gotRows(READ.paste(t, readOpts()));
function pasteRows() { dialog(`<h2>Paste the rows</h2><p class="s">Each line needs a date and an amount.</p><label>Rows<textarea name="t" rows="8" required placeholder="05/12/26  Sample shop  250.00"></textarea></label>${ends("Read")}`, (n) => takeText(n.t)); }
async function gotRows(r) {
  if (!r.rows.length) { render(); toast("No payments were found. The file may use a layout the app does not know yet."); return false; }
  const w = await rpc("read_statement", { account_id: U.acc, rows: r.rows.map(({ date, name, amount, out }) => ({ date, name, amount, out })) }); if (w.error) { render(); toast(why(w.error)); return false; }
  fresh = null; const c = find(U.acc); U = { ...U, res: w.data, total: r.total, off: new Set(), from: (c.kind === "card" && cardBill(c).own?.id) || spenders()[0]?.id }; render(); scrollTo(0, 0); return true;
}
async function addUpload() {
  const l = U.res.rows.filter((r, i) => !r.here && !U.off.has(i)); if (U.busy || !l.length) return; U.busy = true; render(); const ok = await run(rpc("add_statement", { account_id: U.acc, pay_from: U.from, rows: l })); U.busy = false; if (!ok) return render();
  const left = l.filter((r) => !r.pay && !r.refund_of && !r.category_id).length; U = { off: new Set() }; back(); toast(`${l.length} added${left ? `. ${left} still need a category` : ""}`);
}
// The picture is made smaller here, then Google reads its words in your own Drive and the copy is deleted.
async function takeSlip(f) {
  toast("Reading the slip…"); let b64; try { const i = await createImageBitmap(f), k = Math.min(1, 1600 / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = i.width * k; c.height = i.height * k; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); b64 = c.toDataURL("image/jpeg", .88).split(",")[1]; } catch { return toast("That picture could not be opened."); }
  const w = await rpc("read_image", { image: b64 }), x = !w.error && READ.slip(w.data || "", iso(today())); if (!x) return toast(w.error ? why(w.error) : "No amount was found. Type it in instead.");
  const own = (d) => d && accts().find((a) => digits(a.mask || "").some((m) => m.slice(-4) === d.slice(-4) || m.endsWith(d) || m.startsWith(d) || d.endsWith(m.slice(-4))))?.id, acc = own(x.from), to = own(x.to), was = tx.find((t) => t.category_id && t.name && x.name && t.name.toLowerCase() === x.name.toLowerCase()), dup = tx.find((t) => t.kind !== "in" && t.amount === x.amount && Math.abs(D(t.date) - D(x.date)) <= 864e5);
  const open = () => { const o = { dir: to && to !== acc ? "transfer" : "out", amt: String(x.amount), name: x.name, date: x.date, time: x.time, cat: was?.category_id || "", to: to || "", note: x.ref ? "Slip " + x.ref : "" }; if (acc) o.acc = acc; toast(window.DEMO ? "In this demo every picture gives the same made-up slip." : "Check the amount, then save."); openAdd(o); };
  if (dup) { const a = await sheet("This looks recorded already", `<div class="facts"><div><span>${esc(dup.name || "No name")}<small>${nice(dup.date)}, ${esc(acctName(dup.account_id))}</small></span><span>${fx(dup.amount)}</span></div></div>`, [["see", "See that record", "black"], ["add", "Add it anyway"]]); if (a === "see") openTx(dup.id); else open(); } else open();
}
document.addEventListener("click", async (e) => {
  const b = e.target.closest("button"); if (!b || b.closest("dialog") || b.disabled) return; const d = b.dataset, tx1 = (id) => tx.find((t) => t.id === id);
  if (d.go) { if (d.go === "records") st.acct = st.only = ""; if (d.go === "upload") U = { off: new Set() }; if (d.only2) st.ins = d.only2; go(d.go); } else if ("back" in d) { if (cur() === "add") A = null; back(); } else if (d.add) openAdd({ dir: d.add });
  else if ("sum" in d) sumSheet(); else if (d.lim) form("limit", { category_id: d.lim === "all" ? "" : d.lim }); else if ("only" in d) { st.only = d.only; if (d.only) { st.recs = thisYm(); st.kind = st.q = ""; go("records", true); } else render(); }
  else if (d.look) setPrefs({ look: d.look, auto: false }, "Saved"); else if ("autolook" in d) { const v = one("prefs"), on = v.auto || v.look === "auto"; setPrefs({ look: theme(v), auto: !on }, "Saved"); } else if (d.lang) setPrefs({ lang: d.lang }, "Saved"); else if (d.remind) setPrefs({ remind: num(d.remind) }, "Saved"); else if (d.sum1) { st.sum = shift(st.sum, +d.sum1); render(); } else if (d.plan) { const p = plans.find((x) => x.id === d.plan); planForm(p.t, p); }
  else if (d.addsub) { const f = foundSubs().find((x) => x.key === d.addsub); form("bill", { name: f.name, amount: f.amount, day: f.day, every: "month", category_id: f.cat, group: "Subscriptions" }); } else if (d.notsub) run(from("items").insert({ data: { kind: "notsub", key: d.notsub } }), "It will not be suggested again");
  else if (d.tx) openTx(d.tx); else if (d.ev) openEv(d.ev); else if (d.acc) openAcc(d.acc);
  else if (d.form) { const p = pocketOf(d.form), i = p || find(d.form); if (i) form(i.kind === "bill" && i.group === "Insurance" ? "policy" : i.kind, { ...i }, i.id, i.kind === "salary" ? "Salary and paydays" : i.kind === "prefs" ? "The least to keep" : ""); }
  else if ("newsub" in d) form("bill", { group: "Subscriptions", every: "month" }); else if (d.new === "plan") form("plan", { account_id: K("card")[0]?.id, months: 10, first: iso(cardDue(K("card")[0]) || today()) }); else if (d.new) form(d.new, d.new === "pocket" ? { account_id: spenders()[0]?.id } : d.new === "limit" ? { category_id: K("limit").some((l) => !l.category_id) ? often("spending").find((c) => !K("limit").some((l) => l.category_id === c)) : "" } : {}, "", { salary: "Salary and paydays", prefs: "The least to keep" }[d.new]);
  else if (d.promo) { const [c, n] = two(d.promo); form("promo", { ...(n !== "" ? find(c).promos[+n] : {}), card: c, n: n === "" ? null : +n }, n === "" ? "" : "promo"); }
  else if (d.pre) { const [a, to, v] = two(d.pre); openAdd({ dir: "transfer", acc: a, to, amt: v }); }
  else if (d.send) { const c = find(d.send), b = cardBill(c), from = spenders().find((a) => a.id !== b.own?.id); openAdd({ dir: "transfer", amt: String(b.short), ...(from ? { acc: from.id } : {}), to: b.own?.id || "" }); }
  else if (d.askpk) { const [t, k] = d.askpk.split("|"), w = tx.find((v) => v.id === t), q = pockets.find((v) => v.id === k); sheet(`Take this from the ${esc(q.name)} pocket?`, `<p class="s">${esc(w.name || "A payment")}, ${fx(w.amount)}. ${soonDay(w.date).replace(/^./, (c) => c.toUpperCase())}, the pocket has ${fx(q.balance)}.</p>`, [["yes", "Yes", "black"], ["no", "No"]]).then((a) => a === "yes" ? usePk(tx1(t), k) : a === "no" && run(from("items").insert({ data: { kind: "nopk", tx: t } }), "Left as it is")); }
  else if ("fill" in d) fillPockets(); else if ("mvpk" in d) movePocket(); else if (d.pk) openPocket(d.pk); else if (d.frompk) { const [t, p] = two(d.frompk); usePk(tx1(t), p); } else if (d.nopk) run(from("items").insert({ data: { kind: "nopk", tx: d.nopk } }), "Left as it is");
  else if (d.inv) openInv(d.inv); else if ("newinv" in d) form("account", { acctKind: "investment", role: "invest" }, "", cur() === "agroup:lock" ? "Add locked savings" : "Add an investment"); else if ("asort" in d) sortAssets(); else if (d.acatf) acatForm(acats().find((c) => c.id === d.acatf)); else if (d.newacat) acatForm(null, d.newacat); else if ("div" in d) dividend(d.div); else if (d.instax) { const [l, h] = two(d.instax), { id, ...o } = one("tax"); run(from("items").upsert({ id: id || crypto.randomUUID(), data: { pvdPct: 0, sso: 0, rmf: 0, esg: 0, other: 0, ...o, kind: "tax", life: num(l), health: num(h) } }), "Your tax estimate now uses these"); }
  else if (d.up) { U = { off: new Set(), acc: d.up }; go("upload"); } else if (d.recs) { st.acct = d.recs; st.recs = st.kind = st.q = st.only = ""; go("records", true); } else if ("acct0" in d) { st.acct = ""; render(); } else if ("wclear" in d) { st.w = {}; render(); }
  else if ("paste" in d) pasteRows(); else if ("demost" in d) takeText(window.DEMO.statement(U.acc)); else if ("uagain" in d) { U = { off: new Set(), acc: U.acc }; render(); } else if (d.uon) { const i = +d.uon; if (!U.off.delete(i)) U.off.add(i); render(); } else if (d.ucat) { const w = U.res.rows[+d.ucat]; pickCat(w.out ? "spending" : "income", "What was it for?", (c) => { for (const x of U.res.rows) if (!x.here && x.out === w.out && (x === w || (!x.category_id && x.name === w.name))) x.category_id = c; render(); }); } else if ("ufrom" in d) pickAcc("Paid from which account?", accts().filter((a) => a.id !== U.acc), (a) => { U.from = a; render(); }); else if ("uhave" in d) { U.have = !U.have; render(); } else if ("usave" in d) addUpload(); else if (d.payback) payback(d.payback);
  else if (d.forget) { const l = owedBy()[d.forget]; run(from("items").upsert(l.map(({ id, got, ...x }) => ({ id, data: { ...x, closed: true } }))), "").then((ok) => ok && toast("The rest now counts as your spending.", () => run(from("items").upsert(l.map(({ id, got, ...x }) => ({ id, data: x })))))); }
  else if (d.cat1) saveCat(...two(d.cat1)); else if (d.pick) pickCat(tx1(d.pick).kind === "in" ? "income" : "spending", "What was it for?", (c) => saveCat(d.pick, c)); else if (d.own) own(...two(d.own));
  else if (d.ownpick) pickAcc("Which account is it?", accts().filter((a) => a.id !== tx1(d.ownpick).account_id), (a) => own(d.ownpick, a));
  else if (d.gapcat) fillGap(...two(d.gapcat)); else if (d.gappick) pickCat(num(gaps.find((g) => g.tx_id === d.gappick).gap) > 0 ? "income" : "spending", "What was it?", (c) => fillGap(d.gappick, c)); else if (d.gapown) pickAcc("Which of your accounts?", accts().filter((a) => a.id !== gaps.find((g) => g.tx_id === d.gapown).account_id), (a) => fillGap(d.gapown, null, a));
  else if (d.acct) { const [id, a] = two(d.acct); run(from("transactions").update({ account_id: a, review: tx1(id).review.filter((r) => r !== "account") }).eq("id", id), "Saved"); }
  else if (d.keep) run(from("transactions").update({ review: tx1(d.keep).review.filter((r) => r !== "looks_alike") }).eq("id", d.keep), "Kept both"); else if (d.drop) remove("tx", d.drop);
  else if (d.closealert) run(from("alerts").update({ status: "closed", body: null }).eq("id", d.closealert), "Done"); else if (d.fromalert) { const a = alerts.find((x) => x.id === d.fromalert); const x = a.source === "phone:screen" && READ.slip(a.body || "", bkkDay(a.received_at)); openAdd({ amt: String(x?.amount || num(a.body?.match(/([\d,]+\.\d\d)/)?.[1].replace(/,/g, "")) || ""), name: x?.name || "", date: x?.date || bkkDay(a.received_at), ...(x?.time ? { time: x.time } : {}), alert: a.id }); }
  else if ("month" in d) { st.recs = d.month; render(); } else if ("kind" in d) { st.kind = d.kind; render(); } else if (d.ins) { st.ins = shift(st.ins, +d.ins); render(); } else if (d.open) { st.open = st.open === d.open ? "" : d.open; render(); } else if (d.use) { st.use = d.use; render(); } else if (d.at) { st.at = d.at; render(); } else if (d.atp) { st.atp = d.atp; render(); }
  else if (d.cats) { st.cats = d.cats; st.cat = ""; render(); } else if (d.group) { st.cat = st.cat === d.group ? "" : d.group; render(); } else if (d.cat) catForm(catOf(d.cat)); else if (d.subcat) catForm(null, catOf(d.subcat)); else if (d.addcat) catForm(null, null, d.addcat);
  else if (d.dir) { if (A.dir !== d.dir && (d.dir === "in" || A.dir === "in")) A.cat = ""; A.dir = d.dir; if (d.dir !== "out" && find(A.acc)?.kind === "card" && spenders()[0]) A.acc = spenders()[0].id; if (A.to === A.acc) A.to = ""; render(); } else if (d.acat) { A.cat = A.cat === d.acat ? "" : d.acat; render(); } else if (d.ato) { A.to = A.to === d.ato ? "" : d.ato; render(); } else if (d.aacc) pickAcc(d.aacc === "to" ? "Moved to" : A.dir === "in" ? "Into which account?" : "From which account?", accts().filter((a) => d.aacc !== "to" || a.id !== A.acc), (a) => { A[d.aacc] = a; if (A.to === A.acc) A.to = ""; render(); }); else if ("apick" in d) pickCat(A.dir === "in" ? "income" : "spending", "Category", (c) => { A.cat = c; render(); });
  else if (d.key) { const k = d.key; if (k === "x") A.amt = A.amt.slice(0, -1); else if (k === "." ? !A.amt.includes(".") : !/\.\d\d$/.test(A.amt) && A.amt.replace(/\..*/, "").length < 9 + (A.amt.includes(".") ? 1 : 0)) A.amt = (A.amt === "0" && k !== "." ? "" : A.amt || (k === "." ? "0" : "")) + k; $("#amt").textContent = "฿" + amtText(); $("#amt").style.setProperty("--n", amtText().length + 1); $("[data-save]").disabled = !(num(A.amt) > 0) || (A.dir === "transfer" && !A.to); }
  else if ("save" in d) saveAdd();
  else if ("names" in d) dialog(`<h2>My names on transfers</h2><p class="s">One spelling on each line, in Thai and English.</p><label>Names<textarea name="n" rows="5">${esc(names.join("\n"))}</textarea></label>${ends()}`, (n) => run(from("profile").update({ own_names: n.n.split("\n").map((s) => s.trim()).filter(Boolean) }).eq("id", "me"), "Names saved"));
  else if ("connect" in d) connectPhone();
  else if (d.sc) { st.sc = d.sc; render(); } else if (d.sccopy) copy(b, about.shortcut.link + encodeURIComponent(d.sccopy));
  else if ("scon" in d || "scoff" in d) {
    if ("scoff" in d && !(await sheet("Turn off the shortcut?", '<p class="s">The link stops working. Your payments stay.</p>', [["yes", "Turn off", "black"]]))) return;
    b.disabled = true; const r = await rpc("shortcut", { on: "scon" in d }); if (r.error) { b.disabled = false; return toast(why(r.error)); } about = r.about || about; render();
  }
  else if (d.unphone) { if (await sheet("Disconnect this phone?", '<p class="s">It can no longer open your records. You can connect it again later.</p>', [["yes", "Disconnect", "black"]])) { const r = await rpc("disconnect", { id: d.unphone }); if (r.error) return toast(why(r.error)); about = r.about; render(); toast("Disconnected"); } }
  else if ("leave" in d) { if (await sheet("Disconnect this phone?", '<p class="s">Your records stay safe in Google. You need a new code to connect it again.</p>', [["yes", "Disconnect", "black"]])) { const r = await rpc("leave"); if (r.error) return toast(why(r.error)); await window.PHONE.forget(); } }
  else if (b.id === "export") { const r = await rpc("export_mine"); if (r.error) return toast("No copy was made. Try again."); const u = URL.createObjectURL(new Blob([JSON.stringify(r.data)], { type: "application/json" })), a = document.createElement("a"); a.href = u; a.download = `money-${iso(today())}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1e4); }
  else if (b.id === "restore") $("#file").click();
});
document.addEventListener("input", (e) => { const t = e.target; if (t.id === "q") { st.q = t.value; list(); } else if (t.dataset.a === "name") A.name = t.value; });
document.addEventListener("change", async (e) => {
  const t = e.target, a = t.dataset.a;
  if (t.dataset.u === "acc") U.acc = t.value; else if (t.dataset.u && t.files?.[0]) { const f = t.files[0]; t.value = ""; if (t.dataset.u === "file") takeFile(f); else takeSlip(f); }
  else if (t.dataset.w) { const k = t.dataset.w; st.w[k] = k === "when" ? t.value : num(t.value); render(); }
  else if (a && a !== "name") { A[a] = t.value; if (a === "date" && !t.value) A.date = iso(today()); if (A.to === A.acc) A.to = ""; render(); }
  else if (t.id === "file" && t.files[0]) { let j; try { j = JSON.parse(await t.files[0].text()); } catch { } t.value = ""; if (j?.app !== "money") return toast("That file is not a backup from this app."); dialog(`<h2>Go back to this copy?</h2><p>It was made on ${nice(bkkDay(j.made_at))} and has ${j.transactions.length} records. Everything recorded since then is replaced. Save a copy of today’s records first if you may need them.</p>${ends("Go back")}`, () => run(rpc("restore_backup", { p: j }), "Restored")); }
});
const quiet = () => items && !["upload", "forecast"].includes(cur()) && document.visibilityState === "visible" && !$("#dlg").open && cur() !== "add" && !document.activeElement?.closest?.("#q") && load().catch(() => { });
$("#dlg").addEventListener("close", () => { const g = $("#dlg"); if (!g.open) { g.onclick = null; g.replaceChildren(); } });
look(); phoneLight.addEventListener("change", () => { look(); if (items && route.at(-1) === "settings") render(); }); setInterval(quiet, 300000); document.addEventListener("visibilitychange", quiet);

// ---------- start ----------
let hush = 0; document.addEventListener("click", (e) => { if (Date.now() < hush) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);  // the second tap of a double tap on Save
if (window.KEPT?.state) { take(window.KEPT); load().then(() => call()).then((r) => r.error ? toast("Showing your last records. Google did not answer.") : quiet()); } else load().catch((e) => { $("#app").innerHTML = top("Money") + empty("Your records did not load", esc(e?.code === "refused" ? e.message : "Check your connection and open the page again.")); });
}
