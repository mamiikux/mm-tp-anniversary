import { useState , useEffect} from 'react'

// ==========================================
// 📦 1. โซนรวมสไตล์ส่วนกลาง (ประกาศไว้บนสุดนอกฟังก์ชัน App เสมอ เพื่อแก้บั๊กเรียกใช้ก่อนประกาศ)
// ==========================================

// 👑 สไตล์กล่องเนื้อเรื่องแบบ Responsive ส่วนกลางสำหรับเรียกใช้ทุกฉาก
const storyBoxStyle = {
  backgroundColor: 'rgba(245, 245, 245, 0.88)', // 🎨 ปรับเป็นสีเทาควันบุหรี่ละมุนแบบโปร่งแสงเนื้อกระจกตามคำแนะนำ
  padding: '24px', 
  borderRadius: '16px', 
  width: '90%',           
  maxWidth: '550px',      
  margin: '0 auto',       
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  color: '#221409ff !important'
}

// 👑 สไตล์ปุ่มมาตรฐานของระบบเกม (ย้ายมาไว้ด้านบนสุดเพื่อให้ทุกปุ่มในแอปดึงไปใช้ได้ไม่พัง)
const buttonStyle = {
  padding: '12px 24px', 
  fontSize: '16px', 
  margin: '10px',
  cursor: 'pointer', 
  borderRadius: '8px', 
  border: '1px solid #ccc', 
  backgroundColor: '#fff',
  transition: 'all 0.2s ease'
}

// 🖼️ แผนที่คุม "สี" หรือ "ภาพพื้นหลัง" ประจำแต่ละฉาก
const sceneBackgrounds = {
  intro: '#f7d6faff',
  start: '#f7d6faff',       
  downstairs1: '#e5e7eb', 
  kitchen: '#fed7aa',     
  garage: '#cbd5e1',      
  car: '#bae6fd',
  sushiro: 'url("/IMG_8433.JPG")',
  YuzuHamachi: 'url("/IMG_8433.JPG")',
  car2: '#bae6fd',
  star: 'url("/IMG_3740.JPG")',
  mist: 'url("/IMG_3740.JPG")',
  car3: '#bae6fd',
  huahin: 'url("/huahin.png")',
  birthday: 'url("/huahin.png")',
  car4: '#bae6fd',
  morning: '#d4f4fdff',     
  rb: 'url("/IMG_8922.JPG")',
  bracelet: 'url("/IMG_8922.JPG")',
  home: '#f2d4fdff'
}

const blurredBackgroundStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  zIndex: -1,                 
  filter: 'blur(8px)',        
  opacity: 0.4,               
  backgroundSize: 'cover',
  backgroundRepeat: 'no-repeat', 
  backgroundPosition: 'center',
  transition: 'background 0.5s ease', 
}

let currentAudio = null;

// ==========================================
// 🎮 2. ตัวแอปหลักเกมครบรอบ 1 ปี (App Component)
// ==========================================
function App() {
  const [scene, setScene] = useState('intro')      
  const [itemsCount, setItemsCount] = useState(0)  
  const [showHint, setShowHint] = useState(false)   
  const [dialogueIndex, setDialogueIndex] = useState(0)
  const [showMapAlert, setShowMapAlert] = useState(false);
  const [showKeyAlert, setShowKeyAlert] = useState(false) 
  const [wrongAnswerMessage, setWrongAnswerMessage] = useState(''); 
  const [isMuted, setIsMuted] = useState(false)

  // 👑 🎯 ตู้คุมเสียงเทสเพลงเดียวรันยาวต่อเนื่องทั้งเกม
  useEffect(() => {
    const testTrack = '/colorcon_piano.mp3'; 

    if (!currentAudio) {
      currentAudio = new Audio(testTrack);
      currentAudio.loop = true;
    }

    currentAudio.volume = isMuted ? 0 : 0.25;

    const triggerAudio = () => {
      currentAudio.play()
        .then(() => {
          window.removeEventListener('click', triggerAudio);
        })
        .catch(() => {
          window.addEventListener('click', triggerAudio);
        });
    };

    triggerAudio();

    return () => {
      window.removeEventListener('click', triggerAudio);
    };
  }, [isMuted]); 

  // ฟังก์ชันช่วยเช็คช้อยส์สลับฉาก
  const selectChoice = (nextScene) => {
    if (currentAudio) {
      currentAudio.play().catch(err => {
        console.log("เสียงยังโดนล็อกอยู่ชั่วคราว:", err);
      });
    }
    setScene(nextScene)
    setShowHint(false)
    setDialogueIndex(0)
    setShowKeyAlert(false)
    setShowMapAlert(false)
    setWrongAnswerMessage('')
  }


  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' , minHeight: '100vh', position: 'relative' }}>
     
      {/* 🌌 ม่านฉากหลังตัวอัปเกรดความปลอดภัยสูง (อุดรอยรั่วรูปหายฉาก YuzuHamachi) */}
      <div 
        style={{ 
          ...blurredBackgroundStyle, 
          backgroundImage: (sceneBackgrounds[scene] && sceneBackgrounds[scene].toLowerCase().trim().includes('url')) ? sceneBackgrounds[scene] : 'none',
          backgroundColor: (sceneBackgrounds[scene] && !sceneBackgrounds[scene].toLowerCase().trim().includes('url')) ? sceneBackgrounds[scene] : 'transparent'
        }} 
      />
    
      <h1 style={{ 
        fontSize: 'clamp(18px, 4.5vw, 30px)', 
        paddingLeft: '10px',                 
        paddingRight: '10px',
        paddingTop: '90px',                  
        marginBottom: '40px',
        display: 'block'                      
      }}>
        🧸 MM & TP 1st anniversary journey game
      </h1>
   
      <button onClick={() => selectChoice('inventory')} 
        style={{
          ...buttonStyle, 
          position: 'fixed',
          top: '20px',      
          left: '20px',     
          backgroundColor: '#fff3cd',
          padding: '10px 15px',
          borderRadius: '8px',
          zIndex: 1000    
        }}
      >
        🎒 กระเป๋า: {itemsCount} / 6
      </button>

      {scene !== 'start' && scene !== 'intro' && (
        <button onClick={() => setShowHint(true)} 
          style={{
            ...buttonStyle, 
            position: 'fixed',
            top: '20px',      
            right: '20px',     
            backgroundColor: '#99968cff',
            padding: '10px 15px',
            borderRadius: '8px',
            zIndex: 1000    
          }}
        >
          🐱 ถามโรมิโอสิ
        </button>
      )}

      {showHint && (
        <div style={{ color: '#0369a1', fontStyle: 'italic', marginTop: '20px' , border: '1px solid #7dd3fc',
          position: 'fixed',
          top: '80px',         
          right: '20px',        
          borderRadius: '8px',
          padding: '15px',
          maxWidth: '400px',          
          margin: '20px auto',
          backgroundColor: 'rgba(255,255,255,0.9)',
          zIndex: 1000
        }}
        >
          {scene === 'downstairs1' && <p>🐱 น้องแมว: ลองเปิดประตูห้องครัวดูสิเมี๊ยว~</p>}
          {scene === 'sushiro' && <p>🐱 โรมิโอ: เปรี้ยว ๆ </p>}
          {scene === 'star' && <p>🐱 โรมิโอ : เสาหลักหมอก</p>}
          {scene === 'rb' && <p>🐱 โรมิโอ : bonjour</p>}
        </div>
      )}

      {/* 🔊 ปุ่มเปิด-ปิดเสียง */}
      <button 
        onClick={() => setIsMuted(prev => !prev)} 
        style={{
          ...buttonStyle,
          position: 'fixed',
          top: '75px',       
          right: '20px',
          backgroundColor: isMuted ? '#fca5a5' : '#bbf7d0', 
          padding: '8px 12px',
          borderRadius: '8px',
          fontSize: '14px',
          zIndex: 1000,
          fontWeight: 'bold',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}
      >
        {isMuted ? '🔇 เปิดเสียง' : '🔊 ปิดเสียง'}
      </button>


      {/* 🎬 ==================== โซนควบคุมแต่ละฉาก ==================== */}

      {/* ฉากเริ่มต้น */}
      {scene === 'intro' && (
        <div style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)', 
          bottom: '25%',                
          width: '100%',
          zIndex: 10
        }}>
          <button onClick={() => selectChoice('start')} style={buttonStyle}>
            Let's go !
          </button>
        </div>
      )}

      {scene === 'start' && (
        <div style={storyBoxStyle}>
          <h2>ในยามเช้าตรู่ เสียงนาฬิกาปลุกดังขึ้น คุณหันไปข้าง ๆ เตียง ก็พบว่าคนที่นอนด้วยทั้งคืนหายไป ในตอนนั้นคุณคิดว่า</h2>
          <div style={{ marginTop: '20px' }}>
            <button onClick={() => selectChoice('downstairs1')} style={buttonStyle}>
              เขาคงตื่นแล้ว และลงไปหาน้ำดื่มข้างล่าง
            </button>
            <button onClick={() => selectChoice('garage')} style={buttonStyle}>
              น่าจะเกิดอะไรไม่ดีแน่ ๆ 
            </button>
          </div>
        </div>
      )}

      {scene === 'downstairs1' && (
        <div style={storyBoxStyle}>
          <h2>คุณลงมาที่ข้างล่างบ้าน</h2>
          <p>ชั้นล่างบ้านก็ไม่พบ</p>
          <p>หรืออยู่ในครัวกันนะ</p>
          <div style={{ marginTop: '20px' }}>
            <button onClick={() => selectChoice('kitchen')} style={buttonStyle}>
              เปิดประตูห้องครัว
            </button>
            <button onClick={() => selectChoice('garage')} style={buttonStyle}>
              ไปที่โรงรถ
            </button>
          </div>
        </div>
      )}

      {/* ฉากโรงรถ */}
      {scene === 'garage' && (
        <div>
          {(() => {
            const garageDialogues = [
              "คุณเริ่มจะรู้ตัวแล้วว่าเกิดอะไรไม่ดีขึ้นแน่ ๆ...",
              "ทันใดนั้นเอง... คุณก็ได้ยินเสียง 'เมี๊ยว~' ดังมาจากรถคู่ใจของคุณ! 🚗💥",
              "โรมิโอ ! มาอยู่ที่นี่ได้ยังไงกัน",
              "เจ้าแมวสีเทาเอียงหน้าใส่คุณ พร้อมกับคาบกุญแจไว้",
              "นี่มันอะไรกันเนี่ย สงสัยฉันต้องไปสินะ"
            ];

            const collectkey = dialogueIndex === garageDialogues.length - 2;
            const isLastSentence = dialogueIndex === garageDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (collectkey) {
                    setItemsCount(prev => prev + 1); 
                    setShowKeyAlert(true);           
                  }
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{garageDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {showKeyAlert && (
                  <div style={{ marginTop: '20px', backgroundColor: '#fff3cd', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fef08a', color: '#b45309', fontWeight: 'bold' }}>
                    🔑 โรมิโอส่งมอบ "กุญแจรถ" ให้คุณ 1 ดอก! (เก็บเข้ากระเป๋าเรียบร้อยแล้ว)
                  </div>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => selectChoice('car')} style={buttonStyle}>
                      คงไม่มีทางเลือก นอกจากต้องไปสินะ
                    </button>
                  </div>
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากขับรถไปซูชิโร่ */}
      {scene === 'car' && (
        <div>
          {(() => {
            const CarDialogues = [
              "เมี๊ยว",
              "โรมิโอก็จะไปด้วยกันหรอ",
              "มันกระโดดไปนั่งบนเบาะข้างคนขับ ทันใดนั้นคุณก็เหลือบไปเห็นกับตุ๊กตาเด็กผู้หญิงตัวนึง",
              "ไม่ต้องบอกก็รู้ว่านั่นคือหญิงสาวที่เขาตามหา",
              "เกิดอะไรขึ้นกันแน่เนี่ย",
              "มีกระดาษแผ่นหนึ่งถูกม้วนเป็นอย่างดีอยู่ข้าง ๆ ",
              "ดูเหมือนว่าฉันจะต้องไปตามนี้สินะ ที่แรกคงจะเป็นร้านซูชิ" ,
              "เขาขับไปตามทางที่แผนที่บอก ดูเหมือนจะพามาโผล่ที่ร้านซูชิเจ้าดังที่เซ็นจูรี่" ,
              "ก็รู้อยู่หรอกว่าเจ้าหล่อนเขาประทับใจโมเม้นต์นั้นน่ะนะ ก็ไม่นึกว่าจะต้องมาแก้คำสาปกันที่นี่" ,
              "ยังไงก็เถอะ ตั้งแต่เช้ามายังไม่ได้กินอะไรเลย เข้าไปหาอะไรทานสักหน่อยดีกว่า"
            ];

            const collectmap = dialogueIndex === CarDialogues.length - 5;
            const isLastSentence = dialogueIndex === CarDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (collectmap) {
                    setItemsCount(prev => prev + 1); 
                    setShowKeyAlert(true);           
                  }
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{CarDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {dialogueIndex === 5 && (
                  <div style={{ marginTop: '20px', backgroundColor: '#fff3cd', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fef08a', color: '#b45309', fontWeight: 'bold' }}>
                    🗺️ คุณได้รับ 'แผนที่นำทาง'
                  </div>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => selectChoice('sushiro')} style={buttonStyle}>
                      เข้าไปในร้าน
                    </button>
                  </div>
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากร้านซูชิโร่ */}
      {scene === 'sushiro' && (
        <div>
          {(() => {
            const SushiDialogues = [
              "อิรัชชัยมาเสะ มากี่ท่านคะ",
              "ท่านเดียวค่ะ",
              "จากนั้นพนักงานก็เชิญคุณไปนั่งที่โต๊ะ",
              "ลูกค้าเคยเข้าใช้บริการร้านซูชิโร่หรือยังคะ",
              "เคยแล้วค่ะ",
              "ขอบคุณที่ใช้บริการซูชิโร่อย่างต่อเนื่องนะคะ ",
              `คุณหยิบแท็บเล็ตที่วางอยู่ข้าง ๆ โต๊ะ กดสั่งซูชิไปประมาณแปดจาน แน่นอนคุณไม่ลืมที่จะสั่งปลาอาจิ 
              แต่ยังไม่ทันทำอะไร พนักงานก็เอาจานชามอีกชุดมาวางตรงข้าม พร้อมกับชาเขียวมะลิรีฟิลทั้งที่คุณยังไม่ได้สั่ง` ,
              "คุณหยิบกระดาษนั้นขึ้นมาคลี่ดู แล้วพบกับคำถามที่อาจจะนำไปสู่การไขปริศนา" ,
            ];

            const isLastSentence = dialogueIndex === SushiDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{SushiDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px', backgroundColor: '#c3bfb9ff', padding: '10px 15px', borderRadius: '8px', border: '1px solid #797873ff', color: '#221409ff', fontWeight: 'bold' }}>
                    🍣 สั่งซูชิหน้าที่ตอนนี้มิกุชอบมากที่สุด จำนวน 3 จาน
                  </div>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => setWrongAnswerMessage('ก็ชอบนั่นแหละ ชอบจริง ๆ เลยใช่เลย แต่สั่งไปสามจานก็ถอยแล้วอ่าาาา')} style={buttonStyle}>ปลาแซลม่อน</button>
                    <button onClick={() => setWrongAnswerMessage('ก็ชอบกินเหมือนกันนะ แต่ต้องกินตอนมีโปรนะเพราะไม่มีตัง')} style={buttonStyle}>โอโทโร่</button>
                    <button onClick={() => selectChoice('YuzuHamachi')} style={buttonStyle}>ปลาฮามาจิหมักยูสุ </button>
                  </div>
                )}
                
                {wrongAnswerMessage && (
                  <div style={{ marginTop: '15px', backgroundColor: '#fee2e2', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fca5a5', color: '#991b1b', fontWeight: 'bold' }}>
                    {wrongAnswerMessage}
                  </div> 
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากปลาฮามาจิ (รับน้ำหอม) */}
      {scene === 'YuzuHamachi' && (
        <div>
          {(() => {
            const HamachiDialogues = [
              <>คุณตัดสินใจสั่ง<strong>ปลาฮามาจิหมักยูสุ</strong> จำนวน 3 จาน ตามที่ใบกระดาษนั้นบอก</>,
              "หลังจากที่คุณกดสั่งไปแล้วก็ถึงกลับประหลาดใจ แทนที่ซูชิจะมา 3 จาน ตามที่คิดไว้ กลับมีจานสีดำตามมาด้วยทั้งที่ไม่ได้สั่ง",
              "นี่มันอะไรกันน่ะ คุณประหลาดใจที่สิ่งที่มากับจานดำนั้นไม่ใช่อาหาร แต่เป็น...  ",
              "น้ำหอมงั้นเหรอ",
              "คงต้องเกี่ยวอะไรกับการแก้ไขคำสาปแน่ ๆ",
              "คงต้องรีบกินแล้วรีบไปแล้วสิเรา",
            ];

            const collectperfume = dialogueIndex === HamachiDialogues.length - 2;
            const isLastSentence = dialogueIndex === HamachiDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (collectperfume) {
                    setItemsCount(prev => prev + 1); 
                  }
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{HamachiDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {dialogueIndex === 2 && (
                  <div style={{ marginTop: '20px', backgroundColor: '#fff3cd', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fef08a', color: '#b45309', fontWeight: 'bold' }}>
                    🧴 คุณได้รับ 'น้ำหอม miss dior'
                  </div>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => selectChoice('car2')} style={buttonStyle}>
                      ไปกันต่อออ 🚗💨
                    </button>
                  </div>
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากขับรถไปท้องฟ้าจำลอง */}
      {scene === 'car2' && (
        <div>
          {(() => {
            const Car2Dialogues = [
              "หลังจากที่คุณขึ้นรถแล้ว คุณก็หยิบแผนที่ขึ้นมาดูก็พบว่าที่ ๆ ต่อไปที่ต้องไปนั้นไม่ห่างจากตรงนี้มาก",
              <><strong>ท้องฟ้าจำลอง</strong> งั้นหรอ</>,
              "เมี๊ยว~ โรมิโอร้องตอบคล้ายกับจะบอกว่าใช่",
              "ก็คงมีแต่ต้องลุยต่อล่ะนะ",
              <>แต่ก็ชวนให้คิดถึง<strong>เดทแรก</strong>ของเราขึ้นมาเลย</>,
              "สักพักนึงรถก็มาถึงท้องฟ้าจำลอง",
              "คงมีอะไรที่ต้องทำสินะ" ,
            ];

            const isLastSentence = dialogueIndex === Car2Dialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{Car2Dialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => selectChoice('star')} style={buttonStyle}>
                      ซื้อตั๋วแล้วเข้าไปในโดม
                    </button>
                  </div>
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากท้องฟ้าจำลอง */}
      {scene === 'star' && (
        <div>
          {(() => {
            const StarDialogues = [
              "คุณเข้ามาในโดมท้องฟ้าจำลองแล้ว",
              "วันนี้ก็เป็นวันที่ค่อนข้างเงียบสงบ",
              "ฉากบนท้องฟ้าเปลี่ยนเป็นสีม่วงและสีต่าง ๆ ราวกับชวนคุณเข้าไปยังความเวิ้งว้างอันไร้ขอบเขต",
              "แต่ยังไม่ทันได้เอนกายดูนิทรรศการ ก็มีดาวกระดาษตกลงมาจากฟากฟ้า",
              "คุณเลือกที่จะคลี่ดาวกระดาษนั้นด้วยลางสังหรณ์บางอย่าง",
              "คงเป็นการไขปริศนาอะไรอีกแล้วล่ะสิ... "
            ];

            const isLastSentence = dialogueIndex === StarDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{StarDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px', backgroundColor: '#c3bfb9ff', padding: '10px 15px', borderRadius: '8px', border: '1px solid #797873ff', color: '#221409ff', fontWeight: 'bold' }}>
                    ⚔️ ท้องฟ้าอันไร้ขอบเขต ก็เหมือนปราสาทอันไร้ขอบเขต เมนของมิกุในดาบพิฆาตอสูรคือใครกันนะ ?
                  </div>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => setWrongAnswerMessage('ยังทำใจสงสารไม่ได้จริง ๆ')} style={buttonStyle}>ชินะซึกาว่า ซาเนมิ</button>
                    <button onClick={() => selectChoice('mist')} style={buttonStyle}>มุอิจิโร่ โทคิโท </button>
                    <button onClick={() => setWrongAnswerMessage('อิโนสุเกะ อิโมฟุเกะ เอ๊ะ ไม่ใช่')} style={buttonStyle}>คามาโดะ เนซึโกะ</button>
                  </div>
                )}
                
                {wrongAnswerMessage && (
                  <div style={{ marginTop: '15px', backgroundColor: '#fee2e2', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fca5a5', color: '#991b1b', fontWeight: 'bold' }}>
                    {wrongAnswerMessage}
                  </div> 
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากรับพวงกุญแจคุโรมิ */}
      {scene === 'mist' && (
        <div>
          {(() => {
            const mistDialogues = [
              "คุณก็เข้าชมนิทรรศการในโดมตามปกติ จนหนังจบลง",
              "ในจังหวะที่คุณกำลังลุกจากโซฟา เท้าของคุณก็เผลอไปเตะอะไรบางอย่างเข้า  ",
              "พวงกุญแจคุโรมิ ?",
              "ก็สมกับเป็นมิกุดี",
              "จากนั้นคุณก็เก็บพวงกุญแจเข้ากระเป๋า ก่อนจะออกจากโดมแล้วขึ้นรถเพื่อไปต่อ",
            ];

            const collectkuromi = dialogueIndex === mistDialogues.length - 3;
            const isLastSentence = dialogueIndex === mistDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (collectkuromi) {
                    setItemsCount(prev => prev + 1); 
                  }
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{mistDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {dialogueIndex === 2 && (
                  <div style={{ marginTop: '20px', backgroundColor: '#fff3cd', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fef08a', color: '#b45309', fontWeight: 'bold' }}>
                    😈 คุณได้รับ 'พวงกุญแจคุโรมิ'
                  </div>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => selectChoice('car3')} style={buttonStyle}>
                      ออกจากท้องฟ้าจำลอง
                    </button>
                  </div>
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากขับรถทางไกลไปหัวหิน */}
      {scene === 'car3' && (
        <div>
          {(() => {
            const car3Dialogues = [
              "หลังจากที่คุณขึ้นรถแล้ว คุณก็หยิบแผนที่ขึ้นมาดูก็พบว่าที่ ๆ ต่อไปที่ต้องไปนั้นค่อนข้างจะไกลพอสมควร",
              <>ไปถึง<strong>หัวหิน</strong>เลยหรอ</>,
              "คราวนี้ไม่ต้องรอสัญญาณร้องจากโรมิโอเลย แผนที่ของคุณก็กลายเป็นจีพีเอสนำทางไปอย่างไม่ตั้งตัว",
              "ไม่รู้แล้วล่ะว่าต้องทำยังไง ตอนนี้มีพวงกุญแจ น้ำหอม แล้วต่อไปจะเป็นอะไรกันนะ",
              "คุณค่อย ๆ ขับรถผ่านทางหลวงมาจนถึงหัวหิน จริง ๆ ก็ค่อนข้างเย็นแล้ว ค้างสักคืนดีไหมนะ",
            ];

            const isLastSentence = dialogueIndex === car3Dialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{car3Dialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => selectChoice('huahin')} style={buttonStyle}>
                      จองที่พักสักหน่อยดีกว่า
                    </button>
                  </div>
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากหาดหัวหิน */}
      {scene === 'huahin' && (
        <div>
          {(() => {
            const hhDialogues = [
              "จากนั้นคุณก็เข้าไปในแอพจองโรงแรม หาโรงแรมที่ว่าง แล้วก็เก็บของ",
              "คุณลงไปที่ชายหาดของที่พักเพื่อพักผ่อนหย่อนใจ สั่งเครื่องดื่มอเมริกาโน่หวาน 0 มาทานตรงที่นั่งริมชายหาด" ,
              "ในตอนนั้นน้ำก็เริ่มขึ้นแล้วเพราะเป็นช่วงเวลาพระอาทิตย์ใกล้ตก" ,
              "ถ้าไม่ติดว่าต้องแก้คำสาป ทิวทัศน์ข้างหน้าก็น่าเพลินตาอยู่พอสมควร" ,
              "สักพักหนึ่งก็มีขวดโหลบรรจุกระดาษซัดขึ้นมาจากทะเล" ,
              "คุณค่อย ๆ เปิดขวดโหลนั้นเพื่ออ่านข้อความในกระดาษ" ,
            ];

            const isLastSentence = dialogueIndex === hhDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{hhDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px', backgroundColor: '#c3bfb9ff', padding: '10px 15px', borderRadius: '8px', border: '1px solid #797873ff', color: '#221409ff', fontWeight: 'bold' }}>
                    🏖️ เราสองคนมาทำอะไรที่หัวหินกันน่ะ
                  </div>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => selectChoice('birthday')} style={buttonStyle}>มาฉลองวันเกิดมิกุงัย </button>
                    <button onClick={() => setWrongAnswerMessage('ก็อยากฉลองอยู่นะ')} style={buttonStyle}>ฉลองมิกุลาออก</button>
                    <button onClick={() => setWrongAnswerMessage('ไม่เคยมีวันนั้นเกิดขึ้นเลยพี่กลัวพ่อเราจะตาย')} style={buttonStyle}>มาเที่ยวกันกับครอบครัวของเราสองคน</button>
                  </div>
                )}
                
                {wrongAnswerMessage && (
                  <div style={{ marginTop: '15px', backgroundColor: '#fee2e2', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fca5a5', color: '#991b1b', fontWeight: 'bold' }}>
                    {wrongAnswerMessage}
                  </div> 
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากวันเกิดหัวหิน (รับที่รองแก้ว) */}
      {scene === 'birthday' && (
        <div>
          {(() => {
            const bdDialogues = [
              "ใช่แล้วล่ะ เรามาที่นี่กันในวันเกิด",
              "วันเกิดล่วงหน้าน่ะนะ ",
              "ก็เหมือนได้มาพักผ่อนจริง ๆ นั้นแหละ ได้ไปทำอะไรหลายอย่างเลย",
              "จากนั้นพนักงานก็นำอเมริกาโน่หวาน 0 มาเสิร์ฟ พร้อมกับอะไรบางอย่าง",
              "แก้วรองน้ำนี่คุ้น ๆ นะ",
              "จำได้ว่ามิกุชอบไปเวิร์คช้อปมาก ๆ " ,
              "เมื่อไหร่จะได้ไปอีกนะ" ,
              "เห็นทุกวันนี้ชวนแต่ไปตีแบด" ,
              "แต่ฟ้าก็เริ่มมืดแล้ว กินข้าวให้เสร็จแล้วกลับขึ้นห้องดีกว่า" ,
            ];

            const collectplate = dialogueIndex === bdDialogues.length - 5;
            const isLastSentence = dialogueIndex === bdDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (collectplate) {
                    setItemsCount(prev => prev + 1); 
                  }
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{bdDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {dialogueIndex === 4 && (
                  <div style={{ marginTop: '20px', backgroundColor: '#fff3cd', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fef08a', color: '#b45309', fontWeight: 'bold' }}>
                    ☕ คุณได้รับ 'ที่รองแก้วแบบทำมือ'
                  </div>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    {/* 👑 แก้ปุ่มตรงนี้ให้เข้าฉากนอนพักผ่อน car4 ตามเรื่องราว */}
                    <button onClick={() => selectChoice('car4')} style={buttonStyle}>
                      กลับเข้าที่พักเพื่อพักผ่อน 🌙
                    </button>
                  </div>
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากตื่นเช้าวันต่อมาในโรงแรม */}
      {scene === 'car4' && (
        <div>
          {(() => {
            const car4Dialogues = [
              "วันต่อมา.....",
              "คุณตื่นขึ้นมาในยามเช้า แน่นอนว่าคุณไม่ลืมที่จะตั้งนาฬิกาปลุกไว้ที่ตีสี่ครึ่ง เพื่ออะไรก็ไม่ทราบได้",
              "คุณให้ข้าวโรมิโอเสร็จแล้วก็หาข้าวของตัวเอง แล้วเก็บของเตรียมออกจากที่พักในตอนสาย",
              "คุณค่อย ๆ ทบทวนเรื่องราวที่ผ่านมา ทั้งมิกุกลายเป็นตุ๊กตา ไปตามสถานที่ต่าง ๆ ตามความทรงจำที่แผนที่บอก จนพาคุณมาโผล่ที่ประตูสู่ภาคใต้",
              "การเดินทางนี้มันจะใกล้จบหรือยังนะ",
            ];

            const isLastSentence = dialogueIndex === car4Dialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{car4Dialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    {/* 👑 แก้บั๊กลูปค้างเดิม ดันให้วิ่งไปหน้ามุ่งหน้าสู่ราชบุรี (morning) ชาญฉลาด! */}
                    <button onClick={() => selectChoice('morning')} style={buttonStyle}>
                      สตาร์ทรถและออกเดินทางต่อ
                    </button>
                  </div>
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )} 

      {/* ฉากขับรถมุ่งสู่ราชบุรี */}
      {scene === 'morning' && (
        <div>
          {(() => {
            const mnDialogues = [
              "หลังจากที่คุณขึ้นรถแล้ว คุณก็หยิบแผนที่ขึ้นมาดูก็พบว่าที่ ๆ ต่อไปที่ต้องไปนั้นเป็นทางกลับบ้านของคุณ",
              <>ไป<strong>ราชบุรี</strong>สินะ</>,
              "แผนที่ของคุณที่เป็นจีพีเอสนำทางไปยังภาคตะวันตะวันตกของประเทศไทย ผ่านทิวทัศน์ทุ่งหญ้าอันอบอุ่น",
              "ใกล้จะครบแล้วสินะ",
              "คุณมาหยุดอยู่ที่อุทยานเขางู ในตอนกลางวัน แดดเปรี้ยงและร้อนสุด ๆ" ,
              "ไหน ๆ ก็ไหน ๆ แล้ว ซื้อของฝากติดมือไปเสียหน่อยดีกว่า"

            ];

            const isLastSentence = dialogueIndex === mnDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{mnDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    {/* 👑 ปลายทางสุดท้าย เดฟสามารถใส่ชื่อฉากจบ (เช่น ratchaburi_home) ไปแต่งสคริปต์แก้คำสาปต่อได้เลยครับ */}
                    <button onClick={() => selectChoice('rb')} style={buttonStyle}>
                      แวะชมอุทยาน และซื้อของ
                    </button>
                  </div>
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )} 
    {/* ฉากหาดหัวหิน */}
      {scene === 'rb' && (
        <div>
          {(() => {
            const rbDialogues = [
              "คุณเลือกที่จะซื้อปลอกคอแมวให้กับโรมิโอ แมวที่ติดสอยห้อยตามคุณมาทั้งวัน แต่ลงมาจากรถไม่ได้เพราะเป็นฮีทสโตรก",
              "จากนั้นก็ซื้อตุ๊กตาที่โรงงานผลิตตุ๊กตา" ,
              "ซื้อโอ่งดินเผาสักหน่อย" ,
              "และแวะซื้อนมหนองโพ" ,
              "บังเอิญวันคุณซื้อของถึงยอด ร้านนมก็แถมกล่องอะไรบางมาให้" ,
              "แต่ดันเปิดไม่ได้ เพราะมีสลักล็อกไว้ คุณจึงรีบกลับมาเปิดแอร์และนั่งไขรหัสที่มีคำใบ้อยู่ใต้กล่อง" ,
            ];

            const isLastSentence = dialogueIndex === rbDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{rbDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px', backgroundColor: '#c3bfb9ff', padding: '10px 15px', borderRadius: '8px', border: '1px solid #797873ff', color: '#221409ff', fontWeight: 'bold' }}>
                    จงบอกภาษาที่ 3 ที่มิกุสามารถสื่อสารได้ และนำไปไขกับตัวเปิดกล่อง
                  </div>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => selectChoice('bracelet')} style={buttonStyle}>FR</button>
                    <button onClick={() => setWrongAnswerMessage('ฉันพูดไม่เป็น พูดไม่เป็น พูดไม่เป็น')} style={buttonStyle}>JP</button>
                    <button onClick={() => setWrongAnswerMessage('เพราะพูดภาษานี้ไม่ได้อยู่เมกาเลยไม่มีงานสองทำ')} style={buttonStyle}>ES</button>
                  </div>
                )}
                
                {wrongAnswerMessage && (
                  <div style={{ marginTop: '15px', backgroundColor: '#fee2e2', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fca5a5', color: '#991b1b', fontWeight: 'bold' }}>
                    {wrongAnswerMessage}
                  </div> 
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}

      {/* ฉากวันเกิดหัวหิน (รับที่รองแก้ว) */}
      {scene === 'bracelet' && (
        <div>
          {(() => {
            const bcDialogues = [
              "หล่อนพูดฝรั่งเศสได้",
              "นั่นแหละ FR คือรหัสไขกล่องนี้ ",
              "คุณไขกล่องและเปิดกล่องนั้นออกมาดู",
              "พบกับกำไลข้อมือทรงคุ้น ๆ ",
              "นี่มันกำไลข้อมือที่เคยซื้อให้ในวันวาเลนไทน์นี่นา",
              "เหมือนว่าบนกล่องจะมีอะไรเขียนอยู่ " ,
              "ขอแสดงความยินดีด้วย คุณไขปริศนาครบทุกชิ้นแล้ว" ,
              "และประตูมิติก็เปิดขึ้น" ,
              "คำสาปถูกคลายแล้วล่ะ" ,
            ];

            const collectbracelet = dialogueIndex === bcDialogues.length - 5;
            const isLastSentence = dialogueIndex === bcDialogues.length - 1;

            return (
              <div 
                onClick={() => {
                  if (collectbracelet) {
                    setItemsCount(prev => prev + 1); 
                  }
                  if (!isLastSentence) {
                    setDialogueIndex(prev => prev + 1);
                  }
                }}
                style={{ ...storyBoxStyle, cursor: !isLastSentence ? 'pointer' : 'default' }}
              >
                <h2>{bcDialogues[dialogueIndex]}</h2>
                
                {!isLastSentence && (
                  <p style={{ color: '#888', fontSize: '14px', animation: 'pulse 1s infinite' }}>
                    👆 คลิกเพื่ออ่านต่อ...
                  </p>
                )}

                {dialogueIndex === 3 && (
                  <div style={{ marginTop: '20px', backgroundColor: '#fff3cd', padding: '10px 15px', borderRadius: '8px', border: '1px solid #fef08a', color: '#b45309', fontWeight: 'bold' }}>
                    คุณได้รับ 'กำไลข้อมือสลักชื่อ'
                  </div>
                )}

                {isLastSentence && (
                  <div style={{ marginTop: '20px' }}>
                    {/* 👑 แก้ปุ่มตรงนี้ให้เข้าฉากนอนพักผ่อน car4 ตามเรื่องราว */}
                    <button onClick={() => selectChoice('home')} style={buttonStyle}>
                      กลับบ้านกันนะ 🌙
                    </button>
                  </div>
                )}
              </div> 
            ); 
          })()} 
        </div> 
      )}
    {scene === 'home' && (
  <div style={storyBoxStyle}>
    <h2>ในที่สุด... คำสาปก็คลายลงแล้วเมี๊ยว! 🎉</h2>
    <p>ขอบคุณนะที่ร่วมเดินทางและเก็บความทรงจำตลอด 1 ปีที่ผ่านมาด้วยกัน... มีข้อความพิเศษอยากจะบอกล่ะ</p>
    
    {/* 👑 กล่องเล่นวิดีโอตรงๆ จากไฟล์ในเครื่อง */}
    <div style={{ marginTop: '20px', width: '100%', overflow: 'hidden', borderRadius: '12px' }}>
      <video 
        src="/video.MOV" 
        controls       // 👈 โชว์แถบกด Play, Pause, เร่งเสียง
        autoPlay       // 👈 เล่นอัตโนมัติทันทีที่เข้าฉากนี้ (Safari จะยอมให้รันเพราะแฟนคลิกจอมารัวๆ แล้ว)
        style={{ width: '100%', maxHeight: '350px', borderRadius: '12px' }}
      />
    </div>

    {/* 🔘 ปุ่มกดเคลียร์เกม วาร์ปกลับไปหน้าแรกสุด (Home) เพื่อเริ่มเล่นใหม่ */}
    <div style={{ marginTop: '30px' }}>
      <button 
        onClick={() => {
          // ทริกเดฟ: สั่งให้หยุดเล่นเพลงเปียโนเบื้องหลังด้วย ถ้าเล่นวิดีโอจบแล้ว
          if (currentAudio) {
            currentAudio.pause();
            currentAudio = null; 
          }
          selectChoice('intro'); // 👈 วาร์ปกลับไปหน้าแรกสุด (หรือหน้าจอม่านปกเกม)
        }} 
        style={{...buttonStyle, backgroundColor: '#f7d6faff', fontWeight: 'bold'}}
      >
        🔄 เล่นใหม่อีกครั้ง (กลับหน้าแรก)
      </button>
    </div>
  </div>
)}

    </div> 
  );
}

export default App
