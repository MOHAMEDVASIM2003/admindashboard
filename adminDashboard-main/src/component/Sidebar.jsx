import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../Styles/Sidebar.css';
import { ReactComponent as DBicon } from '../Assets/dbicon.svg';
import { ReactComponent as Prdicon } from '../Assets/prdicon.svg';
import { ReactComponent as Favicon } from '../Assets/favicon.svg';
import { ReactComponent as Inbicon } from '../Assets/inbicon.svg';
import { ReactComponent as Orliicon } from '../Assets/orliicon.svg';
import { ReactComponent as Prdcticon } from '../Assets/prdcticon.svg';
import { ReactComponent as Price } from '../Assets/price.svg';
import { ReactComponent as Calen } from '../Assets/calen.svg';
import { ReactComponent as Todo } from '../Assets/todo.svg';
import { ReactComponent as Contact } from '../Assets/contact.svg';
import { ReactComponent as Invoice } from '../Assets/invoice.svg';
import { ReactComponent as Uie } from '../Assets/uie.svg';
import { ReactComponent as Team } from '../Assets/team.svg';
import { ReactComponent as Tab } from '../Assets/tab.svg';
import { ReactComponent as Sett } from '../Assets/sett.svg';
import { ReactComponent as Logou } from '../Assets/logou.svg';

function Sidebar() {
  const location = useLocation(); // To determine the active route

  return (
    <div className="sidebar" style={{ minWidth: '15vw', width: '15vw', height: '100vh', backgroundColor: 'white', borderRight: '1px solid #e0e0e0', position: 'absolute', top: 0, left: 0, boxSizing: 'border-box', overflow: 'hidden' }}>
      <div style={{ 
        height: '100%', 
        overflowY: 'scroll', 
        overflowX: 'hidden', 
        paddingTop: '0', 
        paddingBottom: '16px',
        scrollbarWidth: 'none', // Hide scrollbar in Firefox
        msOverflowStyle: 'none', // Hide scrollbar in IE/Edge
        '&::-webkit-scrollbar': { display: 'none' } // Hide scrollbar in Webkit browsers
      }}>
        {/* Logo */}
        <Link to="/" className="logo-link">
          <h1 className="logo">
            Dash<span className="stkname">Stack</span>
          </h1>
        </Link>

        {/* First Menu Section */}
        <div className="menu" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center',width:'100%' }}>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/dashboard' ? 'active' : ''}>
            <Link to="/dashboard" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/dashboard' ? '#3b82f6' : 'transparent' }}>
              <DBicon className="dbclass" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/dashboard' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/dashboard' ? '#fff' : '#000', margin: 0 }}>Dashboard</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/product' ? 'active' : ''}>
            <Link to="/product" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/product' ? '#3b82f6' : 'transparent' }}>
              <Prdicon className="prclass" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/product' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/product' ? '#fff' : '#000', margin: 0 }}>Products</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/favorite' ? 'active' : ''}>
            <Link to="/favorite" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/favorite' ? '#3b82f6' : 'transparent' }}>
              <Favicon className="prclass" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/favorite' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/favorite' ? '#fff' : '#000', margin: 0 }}>Favorites</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/inbox' ? 'active' : ''}>
            <Link to="/inbox" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/inbox' ? '#3b82f6' : 'transparent' }}>
              <Inbicon className="prclass2" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/inbox' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/inbox' ? '#fff' : '#000', margin: 0 }}>Inbox</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/orderlist' ? 'active' : ''}>
            <Link to="/orderlist" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/orderlist' ? '#3b82f6' : 'transparent' }}>
              <Orliicon className="prclass3" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/orderlist' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/orderlist' ? '#fff' : '#000', margin: 0 }}>Order Lists</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/productlist' ? 'active' : ''}>
            <Link to="/productlist" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/productlist' ? '#3b82f6' : 'transparent' }}>
              <Prdcticon className="prclass4" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/productlist' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/productlist' ? '#fff' : '#000', margin: 0 }}>Product Stock</p>
            </Link>
          </div>
        </div>

        {/* Divider */}
        <hr style={{ margin: '16px 0', borderColor: '#e0e0e0' }} />

        {/* Pages Section */}
        <div className="menu" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/pricing' ? 'active' : ''}>
            <Link to="/pricing" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/pricing' ? '#3b82f6' : 'transparent' }}>
              <Price className="prclass" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/pricing' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/pricing' ? '#fff' : '#000', margin: 0 }}>Pricing</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/calendar' ? 'active' : ''}>
            <Link to="/calendar" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/calendar' ? '#3b82f6' : 'transparent' }}>
              <Calen className="prclass" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/calendar' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/calendar' ? '#fff' : '#000', margin: 0 }}>Calendar</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/todo' ? 'active' : ''}>
            <Link to="/todo" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/todo' ? '#3b82f6' : 'transparent' }}>
              <Todo className="prclass2" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/todo' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/todo' ? '#fff' : '#000', margin: 0 }}>To-Do</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/contact' ? 'active' : ''}>
            <Link to="/contact" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/contact' ? '#3b82f6' : 'transparent' }}>
              <Contact className="prclass3" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/contact' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/contact' ? '#fff' : '#000', margin: 0 }}>Contact</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/invoice' ? 'active' : ''}>
            <Link to="/invoice" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/invoice' ? '#3b82f6' : 'transparent' }}>
              <Invoice className="prclass4" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/invoice' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/invoice' ? '#fff' : '#000', margin: 0 }}>Invoice</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/uielements' ? 'active' : ''}>
            <Link to="/uielements" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/uielements' ? '#3b82f6' : 'transparent' }}>
              <Uie className="prclass2" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/uielements' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/uielements' ? '#fff' : '#000', margin: 0 }}>UI Elements</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/team' ? 'active' : ''}>
            <Link to="/team" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/team' ? '#3b82f6' : 'transparent' }}>
              <Team className="prclass4" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/team' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/team' ? '#fff' : '#000', margin: 0 }}>Team</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/table' ? 'active' : ''}>
            <Link to="/table" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/table' ? '#3b82f6' : 'transparent' }}>
              <Tab className="prclass2" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/table' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/table' ? '#fff' : '#000', margin: 0 }}>Table</p>
            </Link>
          </div>
        </div>

        {/* Divider */}
        <hr style={{ margin: '16px 0', borderColor: '#e0e0e0' }} />

        {/* Bottom Section */}
        <div className="menu" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/settings' ? 'active' : ''}>
            <Link to="/settings" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/settings' ? '#3b82f6' : 'transparent' }}>
              <Sett className="prclass3" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/settings' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/settings' ? '#fff' : '#000', margin: 0 }}>Settings</p>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }} className={location.pathname === '/logout' ? 'active' : ''}>
            <Link to="/logout" className="menu-item" style={{ width: '80%', display: 'flex', alignItems: 'center', padding: '2px 8px', borderRadius: '6px', textDecoration: 'none', backgroundColor: location.pathname === '/logout' ? '#3b82f6' : 'transparent' }}>
              <Logou className="prclass4" style={{ width: '20px', height: '20px', marginRight: '8px', fill: location.pathname === '/logout' ? '#fff' : '#000' }} />
              <p style={{ fontSize: '12px', fontWeight: 400, color: location.pathname === '/logout' ? '#fff' : '#000', margin: 0 }}>Logout</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;