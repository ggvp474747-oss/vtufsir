// src/App.js
import React, { useState, createContext, useContext } from 'react';
import './globals.css';

// РљРѕРЅС‚РµРєСЃС‚ РїСЂРёР»РѕР¶РµРЅРёСЏ
const AppContext = createContext();

const App = () => {
  const [groups, setGroups] = useState([
    { id: 1, name: 'Р“СЂРёС„С„РёРЅРґРѕСЂ', students: 500, rating: 100 },
    { id: 2, name: 'РЎР»РёР·РµСЂРёРЅ', students: 0, rating: 100 },
    { id: 3, name: 'РљРѕРіС‚РµРІСЂР°РЅ', students: 100, rating: 80 }
  ]);

  // eslint-disable-next-line no-unused-vars
  

  // eslint-disable-next-line no-unused-vars
  

  const addGroup = (newGroup) => {
    const id = groups.length > 0 ? Math.max(...groups.map(g => g.id)) + 1 : 1;
    const groupWithId = { 
      ...newGroup, 
      id, 
      rating: 0,
      students: parseInt(newGroup.students) || 0
    };
    setGroups([...groups, groupWithId]);
  };

  return (
    <AppContext.Provider value={{ 
      groups, 
      
       
      addGroup 
    }}>
      <div className="app">
        <Header />
        <div className="main-container">
          <Sidebar />
          <div className="content">
            <div className="main-panel">
              <GroupSection />
              <RatingSection />
            </div>
          </div>
        </div>
      </div>
    </AppContext.Provider>
  );
};

// РљРѕРјРїРѕРЅРµРЅС‚ Р·Р°РіРѕР»РѕРІРєР°
const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">РҐРћР“Р’РђР Р”РЎ</h1>
        <nav className="header-nav">
          <ul className="nav-list">
            
          </ul>
        </nav>
      </div>
    </header>
  );
};

// Р‘РѕРєРѕРІР°СЏ РїР°РЅРµР»СЊ
const Sidebar = () => {
  return (
    <aside className="sidebar">
      
      
      <div className="sidebar-actions">
        <button className="sidebar-btn">Р“СЂСѓРїРїС‹</button>
        <button className="sidebar-btn primary">Р”РѕР±Р°РІРёС‚СЊ РіСЂСѓРїРїСѓ</button>
      </div>

      <div className="sidebar-footer">
        
        <button className="signup-btn">Р”РѕР±Р°РІРёС‚СЊ СѓС‡Р°СЃС‚РЅРёРєР°</button>
        
        
      </div>
    </aside>
  );
};

// РЎРµРєС†РёСЏ РіСЂСѓРїРї
const GroupSection = () => {
  const { groups } = useContext(AppContext);

  return (
    <section className="section">
      <h2 className="section-title">Р“СЂСѓРїРїС‹</h2>
      <div className="groups-list">
        {groups.map(group => (
          <GroupCard key={group.id} group={group} />
        ))}
      </div>
      <AddGroupForm />
    </section>
  );
};

// РљР°СЂС‚РѕС‡РєР° РіСЂСѓРїРїС‹
const GroupCard = ({ group }) => {
  return (
    <div className="group-card">
      <div className="group-header">
        <h3 className="group-name">{group.name}</h3>
        <span className="student-count">{group.students} СѓС‡РµРЅРёРєРѕРІ</span>
      </div>
    </div>
  );
};

// Р¤РѕСЂРјР° РґРѕР±Р°РІР»РµРЅРёСЏ РіСЂСѓРїРїС‹
const AddGroupForm = () => {
  const { addGroup } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    name: '', 
    students: '' 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim()) {
      addGroup(formData);
      setFormData({ name: '', students: '' });
      setIsOpen(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!isOpen) {
    return (
      <button 
        className="add-group-btn"
        // onClick={() => setIsOpen(true)}
      >
        Р”РѕР±Р°РІРёС‚СЊ РіСЂСѓРїРїСѓ
      </button>
    );
  }

  // return (
  //   <div className="add-group-form">
  //     <h3>Р”РѕР±Р°РІРёС‚СЊ РіСЂСѓРїРїСѓ</h3>
  //     <form onSubmit={handleSubmit}>
  //       <div className="form-group">
  //         <label>РќР°Р·РІР°РЅРёРµ РіСЂСѓРїРїС‹:</label>
  //         <input
  //           type="text"
  //           name="name"
  //           value={formData.name}
  //           onChange={handleChange}
  //           required
  //         />
  //       </div>
  //       <div className="form-group">
  //         <label>РљРѕР»РёС‡РµСЃС‚РІРѕ СѓС‡РµРЅРёРєРѕРІ:</label>
  //         <input
  //           type="number"
  //           name="students"
  //           value={formData.students}
  //           onChange={handleChange}
  //         />
  //       </div>
  //       <div className="form-actions">
  //         <button type="submit" className="btn-primary">Р”РѕР±Р°РІРёС‚СЊ</button>
  //         <button 
  //           type="button" 
  //           className="btn-secondary"
  //           onClick={() => setIsOpen(false)}
  //         >
  //           РћС‚РјРµРЅР°
  //         </button>
  //       </div>
  //     </form>
  //   </div>
  // );
};



// РЎРµРєС†РёСЏ СЂРµР№С‚РёРЅРіР° РіСЂСѓРїРї
const RatingSection = () => {
  const { groups } = useContext(AppContext);
  const sortedGroups = [...groups].sort((a, b) => b.rating - a.rating);

  return (
    <section className="section">
      <h2 className="section-title">Р РµР№С‚РёРЅРі РіСЂСѓРїРї</h2>
      <div className="table-container">
        <table className="rating-table">
          <thead>
            <tr>
              <th>РњРµСЃС‚Рѕ</th>
              <th>РќР°Р·РІР°РЅРёРµ РіСЂСѓРїРїС‹</th>
              <th>РћС‚РґРµР» Р±Р°Р»Р»РѕРІ</th>
            </tr>
          </thead>
          <tbody>
            {sortedGroups.map((group, index) => (
              <tr key={group.id}>
                <td>{index + 1}</td>
                <td>{group.name}</td>
                <td>{group.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

// РЎРµРєС†РёСЏ СЃС‚СѓРґРµРЅС‚РѕРІ


export default App;