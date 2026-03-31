import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { Avatar, AvatarImage } from '../ui/avatar';
import { LogOut, User2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/const';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';

function Navbar() {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async (e) => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }

    return (
        <div className="bg-white border-b border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4">
            
                <Link to="/">
                    <h1 className="text-3xl font-bold cursor-pointer tracking-tight">
                 Talent<span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Bridge</span>
                    </h1>
                </Link>

                <div className="flex items-center gap-5">
                    <ul className="flex font-medium items-center gap-5 text-gray-600">
                        {
                            user && user.role == "recruiter" ? (
                                <>
                                    <li className="hover:text-blue-600 transition"> <Link to="/admin/companies">Companies</Link></li>
                                    <li className="hover:text-blue-600 transition"> <Link to="/admin/jobs">Jobs</Link></li>
                                </>
                            ) : (
                                <>
                                    <li className="hover:text-blue-600 transition"> <Link to="/">Home</Link></li>
                                    <li className="hover:text-blue-600 transition"> <Link to="/jobs">Jobs</Link></li>
                                    <li className="hover:text-blue-600 transition"> <Link to="/browse">Browse</Link></li>
                                </>
                            )
                        }
                    </ul>

                    {!user ? (
                        <div className="flex items-center gap-2">
                            <Link to="/login">
                                <Button variant="outline" className="border-slate-300">Login</Button>
                            </Link>
                            <Link to="/signup">
                                
                                <Button className="bg-[#1E293B] hover:bg-[#334155] text-white">Signup</Button>
                            </Link>
                        </div>
                    ) : (
                        <Popover>
                            <PopoverTrigger>
                                <Avatar className="cursor-pointer border border-gray-200">
                                    <AvatarImage src={user?.profile?.profilephoto} alt="@user" />
                                </Avatar>
                            </PopoverTrigger>
                            <PopoverContent className="w-80">
                                <div className="flex gap-4 items-center space-y-2 pb-3 border-b border-gray-100">
                                    <Avatar>
                                        <AvatarImage src={user?.profile?.profilephoto} alt="@user" />
                                    </Avatar>
                                    <div>
                                        <h4 className="font-semibold text-slate-800">{user?.fullname}</h4>
                                        <p className="text-xs text-muted-foreground line-clamp-1">{user?.profile?.bio} </p>
                                    </div>
                                </div>
                                <div className="mt-4 flex flex-col gap-1">
                                    {
                                        user && user.role == "student" && (
                                            <div className="flex space-x-3 items-center hover:bg-slate-50 p-2 rounded-md transition">
                                                <User2 className="w-4 h-4 text-slate-600" />
                                                <Button variant="link" className="p-0 h-auto font-normal text-slate-600"> 
                                                    <Link to="/profile">View Profile</Link> 
                                                </Button>
                                            </div>
                                        )
                                    }
                                    <div className="flex space-x-3 items-center hover:bg-red-50 p-2 rounded-md transition mt-1">
                                        <LogOut className="w-4 h-4 text-red-500" />
                                        <Button onClick={logoutHandler} variant="link" className="p-0 h-auto font-normal text-red-500">
                                            Log-Out
                                        </Button>
                                    </div>
                                </div>
                            </PopoverContent>
                        </Popover>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Navbar;