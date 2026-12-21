

package in.adarsh.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import in.adarsh.entity.User;
import in.adarsh.repository.repo;
 

@Service

public class myservice implements UserDetailsService {
	@Autowired
	private PasswordEncoder encoder; // independent (not from any configMethod

	@Autowired
	private  repo r;
	
	public User add(User user) { // uses PasswordEncoder
	user.setPassword(encoder.encode(user.getPassword()));
		return r.save(user);
	}
	
	public void delete(Long id) {
		r.deleteById(id);
	}
	
	public List<User> alluser(){
		 return r.findAll(); 
	}

	// coming from UserDetailsService which is implimented in this class
	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		 User user = r.findByName(username);
		 
		 if(user==null) {
			 throw new UsernameNotFoundException("User not found");
		 }
		 
		 return org.springframework.security.core.userdetails.User.withUsername(user.getName())
				 .password(user.getPassword()).build();
		 
	}
	
}
