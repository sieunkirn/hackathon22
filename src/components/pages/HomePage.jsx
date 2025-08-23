// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useApp } from '../../contexts/AppContext.jsx'
// import TabHeader from '../common/TabHeader.jsx'
// import '../../styles/components.css'
//
// export default function HomePage() {
//     const { userData } = useApp()
//     const navigate = useNavigate()
//
//     const handleInfoEdit = () => navigate('/info')
//     const handleGoPolicy = () => navigate('/policy')
//     const handleGoChatbot = () => navigate('/chatbot')
//
//     // WelfarePage와 동일한 리스트/카테고리 구성
//     const allPolicies = [
//         { id: 1, title: '전북 구강보건사업', org: '구강건강관리', due: '25.12.31(수) 마감', category: '보건/의료' },
//         { id: 2, title: '서울 청년월세 지원', org: '서울특별시',   due: '상시',              category: '생활/안전' },
//         { id: 3, title: '부산 에너지 바우처', org: '부산광역시',   due: '25.10.15(수) 마감', category: '생활/안전' },
//         { id: 4, title: '전남 장성 숙박할인', org: '장성군',       due: '25.12.31(수) 마감', category: '신규' },
//     ]
//
//     const morePolicies = [
//         { id: 101, title: '경기 농촌일손 긴급지원', org: '경기도',       due: '25.09.30(화) 마감' },
//         { id: 102, title: '대전 어르신 검진비 지원', org: '대전광역시', due: '25.12.31(수) 마감' },
//         { id: 103, title: '전북 농가 재해보험',     org: '전라북도',     due: '상시' },
//     ]
//
//     const categories = ['전체', '생활/안전', '보건/의료', '신규', '인기']
//     const [activeCategory, setActiveCategory] = useState('전체')
//     const filtered = activeCategory === '전체' ? allPolicies : allPolicies.filter(p => p.category === activeCategory)
//
//     return (
//         <div className="home-page">
//             <TabHeader />
//
//             {/* ✅ WelfarePage 스타일/구조를 그대로 적용 */}
//             <div className="page-content welfare-hero">
//                 <div
//                     className="welfare-hero__panel"
//                     onClick={handleGoPolicy}
//                     role="button"
//                     tabIndex={0}
//                     onKeyDown={(e) => {
//                         if (e.key === 'Enter' || e.key === ' ') {
//                             e.preventDefault()
//                             handleGoPolicy()
//                         }
//                     }}
//                     style={{ cursor: 'pointer' }}
//                 >
//                     <div className="welfare-hero__head">
//                         <span className="welfare-hero__title">추천 복지</span>
//                         <button
//                             type="button"
//                             className="linklike"
//                             onClick={(e) => {
//                                 e.stopPropagation()
//                                 handleInfoEdit()
//                             }}
//                         >
//                             정보수정 &gt;
//                         </button>
//                     </div>
//                     <div className="welfare-hero__count">{userData?.recommendedCount ?? 2}건</div>
//                 </div>
//
//                 {/* 리스트 1: 카테고리 필터 대상 */}
//                 <section className="policy-list">
//                     <h4>많이 본 정책</h4>
//                     {filtered.map(p => (
//                         <button key={p.id} className="policy-row" onClick={handleGoPolicy} type="button">
//                             <img className="policy-row__logo" src="/images/govLogo.png" alt="보건복지부" />
//                             <div className="policy-row__body">
//                                 <p className="policy-row__title">{p.title}</p>
//                                 <p className="policy-row__meta">
//                                     {p.org} <span className="dot">•</span> {p.due}
//                                 </p>
//                             </div>
//                         </button>
//                     ))}
//                 </section>
//
//                 <img
//                     src="/images/alarm.png"
//                     alt="알림"
//                     style={{ cursor: 'pointer' }}
//                     onClick={(e) => {
//                         e.stopPropagation();
//                         handleInfoEdit();
//                     }}
//                 />
//
//
//                 {/* 리스트 2: 추가 리스트 */}
//                 <section className="policy-list policy-list--more">
//                     <h4>신규 정책</h4>
//                     {morePolicies.map(p => (
//                         <button key={p.id} className="policy-row" onClick={handleGoPolicy} type="button">
//                             <img className="policy-row__logo" src="/images/govLogo.png" alt="보건복지부" />
//                             <div className="policy-row__body">
//                                 <p className="policy-row__title">{p.title}</p>
//                                 <p className="policy-row__meta">
//                                     {p.org} <span className="dot">•</span> {p.due}
//                                 </p>
//                             </div>
//                         </button>
//                     ))}
//                 </section>
//             </div>
//
//             {/* 플로팅 챗봇 */}
//             <button className="floating-chatbot" onClick={handleGoChatbot} aria-label="챗봇 열기">
//                 <img src="/images/chatbot.png" alt="챗봇" />
//             </button>
//         </div>
//     )
// }

// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useApp } from '../../contexts/AppContext.jsx'
// import TabHeader from '../common/TabHeader.jsx'
// import '../../styles/components.css'
//
// // ✅ api 함수 import
// import { checkHealth, sendChatMessage } from "./api/api.js";
//
// export default function HomePage() {
//     const { userData } = useApp()
//     const navigate = useNavigate()
//
//     // API 상태
//     const [serverStatus, setServerStatus] = useState('로딩 중...')
//     const [chatResponse, setChatResponse] = useState('')
//
//     // 서버 헬스체크
//     useEffect(() => {
//         checkHealth()
//             .then((data) => {
//                 console.log("헬스체크 성공:", data)
//                 setServerStatus('서버 연결 성공 ✅')
//             })
//             .catch((err) => {
//                 console.error("헬스체크 에러:", err)
//                 setServerStatus('서버 연결 실패 ❌')
//             });
//     }, []);
//
//     // 채팅 API 테스트
//     const handleSendChat = async () => {
//         try {
//             const res = await sendChatMessage("안녕하세요! 백엔드랑 연결됐나요?")
//             setChatResponse(res.reply || JSON.stringify(res))
//         } catch (err) {
//             setChatResponse("채팅 API 오류 ❌")
//         }
//     }
//
//     const handleInfoEdit = () => navigate('/info')
//     const handleGoPolicy = () => navigate('/policy')
//     const handleGoChatbot = () => navigate('/chatbot')
//
//     const allPolicies = [
//         { id: 1, title: '전북 구강보건사업', org: '구강건강관리', due: '25.12.31(수) 마감', category: '보건/의료' },
//         { id: 2, title: '서울 청년월세 지원', org: '서울특별시',   due: '상시',              category: '생활/안전' },
//         { id: 3, title: '부산 에너지 바우처', org: '부산광역시',   due: '25.10.15(수) 마감', category: '생활/안전' },
//         { id: 4, title: '전남 장성 숙박할인', org: '장성군',       due: '25.12.31(수) 마감', category: '신규' },
//     ]
//
//     const morePolicies = [
//         { id: 101, title: '경기 농촌일손 긴급지원', org: '경기도',       due: '25.09.30(화) 마감' },
//         { id: 102, title: '대전 어르신 검진비 지원', org: '대전광역시', due: '25.12.31(수) 마감' },
//         { id: 103, title: '전북 농가 재해보험',     org: '전라북도',     due: '상시' },
//     ]
//
//     const categories = ['전체', '생활/안전', '보건/의료', '신규', '인기']
//     const [activeCategory, setActiveCategory] = useState('전체')
//     const filtered = activeCategory === '전체' ? allPolicies : allPolicies.filter(p => p.category === activeCategory)
//
//     return (
//         <div className="home-page">
//             <TabHeader />
//
//             {/* ✅ 서버 상태 / 테스트 UI */}
//             <div style={{ padding: '10px', background: '#f9f9f9', borderRadius: '8px', margin: '10px' }}>
//                 <p><strong>서버 상태:</strong> {serverStatus}</p>
//                 <button onClick={handleSendChat} style={{ marginTop: '6px' }}>
//                     채팅 API 테스트
//                 </button>
//                 {chatResponse && <p>응답: {chatResponse}</p>}
//             </div>
//
//             <div className="page-content welfare-hero">
//                 <div
//                     className="welfare-hero__panel"
//                     onClick={handleGoPolicy}
//                     role="button"
//                     tabIndex={0}
//                     onKeyDown={(e) => {
//                         if (e.key === 'Enter' || e.key === ' ') {
//                             e.preventDefault()
//                             handleGoPolicy()
//                         }
//                     }}
//                     style={{ cursor: 'pointer' }}
//                 >
//                     <div className="welfare-hero__head">
//                         <span className="welfare-hero__title">추천 복지</span>
//                         <button
//                             type="button"
//                             className="linklike"
//                             onClick={(e) => {
//                                 e.stopPropagation()
//                                 handleInfoEdit()
//                             }}
//                         >
//                             정보수정 &gt;
//                         </button>
//                     </div>
//                     <div className="welfare-hero__count">{userData?.recommendedCount ?? 2}건</div>
//                 </div>
//
//                 <section className="policy-list">
//                     <h4>많이 본 정책</h4>
//                     {filtered.map(p => (
//                         <button key={p.id} className="policy-row" onClick={handleGoPolicy} type="button">
//                             <img className="policy-row__logo" src="/images/govLogo.png" alt="보건복지부" />
//                             <div className="policy-row__body">
//                                 <p className="policy-row__title">{p.title}</p>
//                                 <p className="policy-row__meta">
//                                     {p.org} <span className="dot">•</span> {p.due}
//                                 </p>
//                             </div>
//                         </button>
//                     ))}
//                 </section>
//
//                 <img
//                     src="/images/alarm.png"
//                     alt="알림"
//                     style={{ cursor: 'pointer' }}
//                     onClick={(e) => {
//                         e.stopPropagation();
//                         handleInfoEdit();
//                     }}
//                 />
//
//                 <section className="policy-list policy-list--more">
//                     <h4>신규 정책</h4>
//                     {morePolicies.map(p => (
//                         <button key={p.id} className="policy-row" onClick={handleGoPolicy} type="button">
//                             <img className="policy-row__logo" src="/images/govLogo.png" alt="보건복지부" />
//                             <div className="policy-row__body">
//                                 <p className="policy-row__title">{p.title}</p>
//                                 <p className="policy-row__meta">
//                                     {p.org} <span className="dot">•</span> {p.due}
//                                 </p>
//                             </div>
//                         </button>
//                     ))}
//                 </section>
//             </div>
//
//             <button className="floating-chatbot" onClick={handleGoChatbot} aria-label="챗봇 열기">
//                 <img src="/images/chatbot.png" alt="챗봇" />
//             </button>
//         </div>
//     )
// }

// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useApp } from '../../contexts/AppContext.jsx';
// import TabHeader from '../common/TabHeader.jsx';
// import '../../styles/components.css';
//
// // ✅ API 함수 import
// import { checkHealth, sendChatMessage } from "./api/api.js";
//
// export default function HomePage() {
//     const { userData } = useApp();
//     const navigate = useNavigate();
//
//     // 서버 상태
//     const [serverStatus, setServerStatus] = useState('로딩 중...');
//     const [chatResponse, setChatResponse] = useState('');
//
//     // 서버 헬스체크
//     useEffect(() => {
//         checkHealth()
//             .then((data) => {
//                 console.log("헬스체크 성공:", data);
//                 setServerStatus('서버 연결 성공 ✅');
//             })
//             .catch((err) => {
//                 console.error("헬스체크 에러:", err);
//                 setServerStatus('서버 연결 실패 ❌');
//             });
//     }, []);
//
//     // 채팅 API 테스트
//     const handleSendChat = async () => {
//         try {
//             const res = await sendChatMessage("안녕하세요! 백엔드랑 연결됐나요?");
//             setChatResponse(res.reply || JSON.stringify(res));
//         } catch (err) {
//             setChatResponse("채팅 API 오류 ❌");
//         }
//     };
//
//     const handleInfoEdit = () => navigate('/info');
//     const handleGoPolicy = () => navigate('/policy');
//     const handleGoChatbot = () => navigate('/chatbot');
//
//     const allPolicies = [
//         { id: 1, title: '전북 구강보건사업', org: '구강건강관리', due: '25.12.31(수) 마감', category: '보건/의료' },
//         { id: 2, title: '서울 청년월세 지원', org: '서울특별시', due: '상시', category: '생활/안전' },
//         { id: 3, title: '부산 에너지 바우처', org: '부산광역시', due: '25.10.15(수) 마감', category: '생활/안전' },
//         { id: 4, title: '전남 장성 숙박할인', org: '장성군', due: '25.12.31(수) 마감', category: '신규' },
//     ];
//
//     const morePolicies = [
//         { id: 101, title: '경기 농촌일손 긴급지원', org: '경기도', due: '25.09.30(화) 마감' },
//         { id: 102, title: '대전 어르신 검진비 지원', org: '대전광역시', due: '25.12.31(수) 마감' },
//         { id: 103, title: '전북 농가 재해보험', org: '전라북도', due: '상시' },
//     ];
//
//     const categories = ['전체', '생활/안전', '보건/의료', '신규', '인기'];
//     const [activeCategory, setActiveCategory] = useState('전체');
//     const filtered = activeCategory === '전체' ? allPolicies : allPolicies.filter(p => p.category === activeCategory);
//
//     return (
//         <div className="home-page">
//             <TabHeader />
//
//             {/* 서버 상태 / 테스트 UI */}
//             <div style={{ padding: '10px', background: '#f9f9f9', borderRadius: '8px', margin: '10px' }}>
//                 <p><strong>서버 상태:</strong> {serverStatus}</p>
//                 <button onClick={handleSendChat} style={{ marginTop: '6px' }}>
//                     채팅 API 테스트
//                 </button>
//                 {chatResponse && <p>응답: {chatResponse}</p>}
//             </div>
//
//             <div className="page-content welfare-hero">
//                 <div
//                     className="welfare-hero__panel"
//                     onClick={handleGoPolicy}
//                     role="button"
//                     tabIndex={0}
//                     onKeyDown={(e) => {
//                         if (e.key === 'Enter' || e.key === ' ') {
//                             e.preventDefault();
//                             handleGoPolicy();
//                         }
//                     }}
//                     style={{ cursor: 'pointer' }}
//                 >
//                     <div className="welfare-hero__head">
//                         <span className="welfare-hero__title">추천 복지</span>
//                         <button
//                             type="button"
//                             className="linklike"
//                             onClick={(e) => {
//                                 e.stopPropagation();
//                                 handleInfoEdit();
//                             }}
//                         >
//                             정보수정 &gt;
//                         </button>
//                     </div>
//                     <div className="welfare-hero__count">{userData?.recommendedCount ?? 2}건</div>
//                 </div>
//
//                 <section className="policy-list">
//                     <h4>많이 본 정책</h4>
//                     {filtered.map(p => (
//                         <button key={p.id} className="policy-row" onClick={handleGoPolicy} type="button">
//                             <img className="policy-row__logo" src="/images/govLogo.png" alt="보건복지부" />
//                             <div className="policy-row__body">
//                                 <p className="policy-row__title">{p.title}</p>
//                                 <p className="policy-row__meta">
//                                     {p.org} <span className="dot">•</span> {p.due}
//                                 </p>
//                             </div>
//                         </button>
//                     ))}
//                 </section>
//
//                 <img
//                     src="/images/alarm.png"
//                     alt="알림"
//                     style={{ cursor: 'pointer' }}
//                     onClick={(e) => {
//                         e.stopPropagation();
//                         handleInfoEdit();
//                     }}
//                 />
//
//                 <section className="policy-list policy-list--more">
//                     <h4>신규 정책</h4>
//                     {morePolicies.map(p => (
//                         <button key={p.id} className="policy-row" onClick={handleGoPolicy} type="button">
//                             <img className="policy-row__logo" src="/images/govLogo.png" alt="보건복지부" />
//                             <div className="policy-row__body">
//                                 <p className="policy-row__title">{p.title}</p>
//                                 <p className="policy-row__meta">
//                                     {p.org} <span className="dot">•</span> {p.due}
//                                 </p>
//                             </div>
//                         </button>
//                     ))}
//                 </section>
//             </div>
//
//             <button className="floating-chatbot" onClick={handleGoChatbot} aria-label="챗봇 열기">
//                 <img src="/images/chatbot.png" alt="챗봇" />
//             </button>
//         </div>
//     );
// }

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext.jsx';
import TabHeader from '../common/TabHeader.jsx';
import '../../styles/components.css';

// ✅ api 함수 import
import { checkHealth, sendChatMessage } from "./api/api.js";

export default function HomePage() {
    const { userData } = useApp();
    const navigate = useNavigate();

    const [serverStatus, setServerStatus] = useState('로딩 중...');
    const [chatInput, setChatInput] = useState('');
    const [chatResponse, setChatResponse] = useState('');

    // 서버 헬스체크
    useEffect(() => {
        checkHealth()
            .then((data) => {
                console.log("헬스체크 성공:", data);
                setServerStatus('서버 연결 성공 ✅');
            })
            .catch((err) => {
                console.error("헬스체크 에러:", err);
                setServerStatus('서버 연결 실패 ❌');
            });
    }, []);

    // 채팅 API 요청
    const handleSendChat = async () => {
        if (!chatInput.trim()) return;
        try {
            const res = await sendChatMessage(chatInput);
            setChatResponse(res.reply || JSON.stringify(res));
        } catch (err) {
            setChatResponse("채팅 API 오류 ❌");
        }
    };

    // 네비게이션
    const handleInfoEdit = () => navigate('/info');
    const handleGoPolicy = () => navigate('/policy');
    const handleGoChatbot = () => navigate('/chatbot');

    // 정책 리스트
    const allPolicies = [
        { id: 1, title: '전북 구강보건사업', org: '구강건강관리', due: '25.12.31(수) 마감', category: '보건/의료' },
        { id: 2, title: '서울 청년월세 지원', org: '서울특별시', due: '상시', category: '생활/안전' },
        { id: 3, title: '부산 에너지 바우처', org: '부산광역시', due: '25.10.15(수) 마감', category: '생활/안전' },
        { id: 4, title: '전남 장성 숙박할인', org: '장성군', due: '25.12.31(수) 마감', category: '신규' },
    ];

    const morePolicies = [
        { id: 101, title: '경기 농촌일손 긴급지원', org: '경기도', due: '25.09.30(화) 마감' },
        { id: 102, title: '대전 어르신 검진비 지원', org: '대전광역시', due: '25.12.31(수) 마감' },
        { id: 103, title: '전북 농가 재해보험', org: '전라북도', due: '상시' },
    ];

    const categories = ['전체', '생활/안전', '보건/의료', '신규', '인기'];
    const [activeCategory, setActiveCategory] = useState('전체');
    const filtered = activeCategory === '전체' ? allPolicies : allPolicies.filter(p => p.category === activeCategory);

    return (
        <div className="home-page">
            <TabHeader />

            {/* ✅ 서버 상태 & Chat API 테스트 UI */}
            <div style={{ padding: '12px', background: '#f9f9f9', borderRadius: '8px', margin: '12px' }}>
                <p><strong>서버 상태:</strong> {serverStatus}</p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                    <input
                        type="text"
                        placeholder="메시지를 입력하세요"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        style={{ flex: 1, padding: '6px', border: '1px solid #ccc', borderRadius: '4px' }}
                    />
                    <button onClick={handleSendChat} style={{ padding: '6px 12px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px' }}>
                        전송
                    </button>
                </div>
                {chatResponse && (
                    <div style={{ marginTop: '8px', padding: '8px', background: '#fff', border: '1px solid #ddd', borderRadius: '4px' }}>
                        <strong>응답:</strong> {chatResponse}
                    </div>
                )}
            </div>

            {/* 기존 메인 UI */}
            <div className="page-content welfare-hero">
                <div
                    className="welfare-hero__panel"
                    onClick={handleGoPolicy}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleGoPolicy(); } }}
                    style={{ cursor: 'pointer' }}
                >
                    <div className="welfare-hero__head">
                        <span className="welfare-hero__title">추천 복지</span>
                        <button type="button" className="linklike" onClick={(e) => { e.stopPropagation(); handleInfoEdit(); }}>
                            정보수정 &gt;
                        </button>
                    </div>
                    <div className="welfare-hero__count">{userData?.recommendedCount ?? 2}건</div>
                </div>

                <section className="policy-list">
                    <h4>많이 본 정책</h4>
                    {filtered.map(p => (
                        <button key={p.id} className="policy-row" onClick={handleGoPolicy} type="button">
                            <img className="policy-row__logo" src="/images/govLogo.png" alt="보건복지부" />
                            <div className="policy-row__body">
                                <p className="policy-row__title">{p.title}</p>
                                <p className="policy-row__meta">{p.org} <span className="dot">•</span> {p.due}</p>
                            </div>
                        </button>
                    ))}
                </section>

                <img src="/images/alarm.png" alt="알림" style={{ cursor: 'pointer' }} onClick={(e) => { e.stopPropagation(); handleInfoEdit(); }} />

                <section className="policy-list policy-list--more">
                    <h4>신규 정책</h4>
                    {morePolicies.map(p => (
                        <button key={p.id} className="policy-row" onClick={handleGoPolicy} type="button">
                            <img className="policy-row__logo" src="/images/govLogo.png" alt="보건복지부" />
                            <div className="policy-row__body">
                                <p className="policy-row__title">{p.title}</p>
                                <p className="policy-row__meta">{p.org} <span className="dot">•</span> {p.due}</p>
                            </div>
                        </button>
                    ))}
                </section>
            </div>

            {/* 플로팅 챗봇 */}
            <button className="floating-chatbot" onClick={handleGoChatbot} aria-label="챗봇 열기">
                <img src="/images/chatbot.png" alt="챗봇" />
            </button>
        </div>
    );
}
